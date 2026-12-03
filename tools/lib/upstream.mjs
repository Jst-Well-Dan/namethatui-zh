/**
 * 上游 namethatui.com 的抓取与比对工具（watch / sync 共用）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const SNAPSHOT = path.join(ROOT, 'tools', 'upstream-snapshot.json');
export const ORIGIN = 'https://namethatui.com';
export const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let proxyNoted = false;

async function fetchOnce(url, { viaProxy, timeout }) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeout);
  try {
    const headers = { 'user-agent': UA, accept: 'text/html,application/xml,*/*' };
    if (viaProxy) headers['x-return-format'] = 'html';
    const res = await fetch(viaProxy ? `https://r.jina.ai/${url}` : url, { headers, signal: ctl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (!text || text.length < 40) throw new Error('空响应');
    return text;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 直连优先；云主机 IP 常被 Cloudflare 403，失败自动改走 r.jina.ai 代理。
 * UPSTREAM_FORCE_PROXY=1 直接走代理（Actions 里用）。
 */
export async function fetchText(url, { attempts = 2, timeout = 90_000 } = {}) {
  const modes = process.env.UPSTREAM_FORCE_PROXY === '1' ? [true] : [false, true];
  let lastErr;
  for (const viaProxy of modes) {
    for (let i = 0; i < attempts; i++) {
      try {
        return await fetchOnce(url, { viaProxy, timeout });
      } catch (e) {
        lastErr = e;
        if (i < attempts - 1) await sleep(2000 * (i + 1));
      }
    }
    if (!viaProxy && !proxyNoted) {
      proxyNoted = true;
      console.log(`[upstream] 直连失败（${lastErr?.message || lastErr}），改用 r.jina.ai 代理`);
    }
  }
  throw lastErr;
}

export const strip = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function parseSitemap(xml) {
  const terms = [];
  const pages = [];
  const lastmod = {};
  // 优先按 <url> 成对解析，才能把 <loc> 和 <lastmod> 对应起来
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const pairs = blocks.length
    ? blocks
        .map((b) => ({
          loc: (b.match(/<loc>([^<]+)<\/loc>/) || [])[1],
          lm: (b.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || '',
        }))
        .filter((p) => p.loc)
    : [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => ({ loc: m[1], lm: '' }));

  for (const { loc, lm } of pairs) {
    const rel = loc.trim().replace(ORIGIN, '') || '/';
    const m = rel.match(/^\/(web|macos)\/([a-z0-9-]+)$/);
    if (m) {
      const slug = `${m[1]}/${m[2]}`;
      terms.push(slug);
      if (lm) lastmod[slug] = lm;
    } else if (rel !== '/') pages.push(rel);
  }
  return { terms: [...new Set(terms)], pages: [...new Set(pages)], lastmod };
}

export function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const block = m[1];
    const get = (tag) => {
      const r = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
      return r ? strip(r[1]) : '';
    };
    return { title: get('title'), link: get('link'), pubDate: get('pubDate'), description: get('description') };
  });
}

/** 从词条详情页抽出英文参考资料（供写中文条目使用） */
export async function fetchTermRefs(slug) {
  const url = `${ORIGIN}/${slug}`;
  try {
    const html = await fetchText(url);
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const title = h1 ? strip(h1[1]) : slug;

    const akaM = html.match(/also called ([\s\S]{3,300}?)<\/p>/);
    const aka = akaM ? strip(akaM[1]) : '';

    let api = '';
    const h1end = html.indexOf('</h1>');
    const txt = h1end > 0 ? strip(html.slice(h1end, h1end + 1200)).slice(0, 420) : '';
    const apiM = txt.match(/\/\s*([^/\n]{2,140}?)\s*\//);
    if (apiM) api = apiM[1].trim();

    const summaryM = html.match(/<meta name="description" content="([^"]*)"/);
    const summary = summaryM ? strip(summaryM[1]) : '';

    const parts = [...html.matchAll(/<li id="part-[^"]*"([\s\S]*?)<\/li>/g)].map((m) => {
      const b = m[1];
      const name = b.match(/font-medium">([\s\S]*?)<\/span>/);
      const code = b.match(/<code[^>]*>([\s\S]*?)<\/code>/);
      const gloss = b.match(/text-muted-foreground">([\s\S]*?)<\/p>/);
      return {
        name: name ? strip(name[1]) : '',
        code: code ? strip(code[1]) : '',
        gloss: gloss ? strip(gloss[1]) : '',
      };
    });

    const codeRows = [];
    const tableM = html.match(/>In code<\/h2>([\s\S]*?)<\/table>/);
    if (tableM) {
      for (const row of tableM[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
        const tds = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((t) => strip(t[1]));
        if (tds.length >= 2) codeRows.push({ k: tds[0], v: tds[1], note: tds[2] || '' });
      }
    }

    const related = [];
    const seeM = html.match(/>See also<\/h2>([\s\S]*?)<\/section>/);
    if (seeM) {
      for (const m of seeM[1].matchAll(/href="\/((?:web|macos)\/[a-z0-9-]+)"/g)) {
        if (!related.includes(m[1])) related.push(m[1]);
      }
    }

    return { slug, url, platform: slug.split('/')[0], title, aka, api, summary, parts, code: codeRows, related, ok: true };
  } catch (e) {
    return { slug, url, platform: slug.split('/')[0], ok: false, error: String(e.message || e) };
  }
}

export function loadSnapshot() {
  try {
    return JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'));
  } catch {
    return null;
  }
}

export function writeSnapshot({ now, remote, previous, feedBySlug }) {
  const terms = {};
  for (const s of remote.terms) terms[s] = previous?.terms?.[s] || now;
  const titles = { ...(previous?.titles || {}) };
  for (const [slug, it] of feedBySlug) if (it.title) titles[slug] = it.title;
  // lastmod 是上游给的修改时间，用来发现「已有词条被改了」而不仅是「新增了谁」
  const lastmod = { ...(previous?.lastmod || {}) };
  for (const [slug, lm] of Object.entries(remote.lastmod || {})) lastmod[slug] = lm;
  const payload = { lastChecked: now, terms, titles, pages: remote.pages, lastmod };
  fs.writeFileSync(SNAPSHOT, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  return payload;
}

/** 读取上游 sitemap + feed，并算出与快照的差异 */
export async function collect() {
  const [sitemapXml, feedXml] = await Promise.all([fetchText(`${ORIGIN}/sitemap.xml`), fetchText(`${ORIGIN}/feed.xml`)]);
  const remote = parseSitemap(sitemapXml);
  const feed = parseFeed(feedXml);
  const feedBySlug = new Map();
  for (const it of feed) {
    const m = it.link.match(/\/(web|macos)\/([a-z0-9-]+)$/);
    if (m) feedBySlug.set(`${m[1]}/${m[2]}`, it);
  }

  const snapshot = loadSnapshot();
  const isBaseline = !snapshot;
  const known = new Set(Object.keys(snapshot?.terms || {}));
  const knownPages = new Set(snapshot?.pages || []);
  const prevLastmod = snapshot?.lastmod || {};
  // 旧快照没有 lastmod 字段时，第一次只当基准，不把 101 条全报成「变了」
  const hasLastmodBaseline = Object.keys(prevLastmod).length > 0;
  const addedSlugs = isBaseline ? [] : remote.terms.filter((s) => !known.has(s));
  const changedSlugs = !snapshot || !hasLastmodBaseline
    ? []
    : remote.terms.filter((s) => {
        if (!known.has(s)) return false; // 新增的另算
        const now = remote.lastmod?.[s];
        const was = prevLastmod[s];
        if (!now || !was) return false;
        return Date.parse(now) > Date.parse(was);
      });

  return {
    remote,
    feed,
    feedBySlug,
    snapshot,
    isBaseline,
    hasLastmodBaseline,
    base: snapshot?.lastChecked || null,
    addedSlugs,
    changedSlugs,
    removed: isBaseline ? [] : [...known].filter((s) => !remote.terms.includes(s)),
    newPages: isBaseline ? [] : remote.pages.filter((p) => !knownPages.has(p)),
    feedNew: snapshot ? feed.filter((it) => it.pubDate && Date.parse(it.pubDate) > Date.parse(snapshot.lastChecked)) : [],
  };
}

/** 生成 Markdown 报告（issue / 邮件 / 本地排查共用） */
export function mdReport({ now, base, added, removed, renamed, newPages, changed, feedNew, failed, remoteTotal, localTotal }) {
  changed = changed || [];
  const L = [];
  L.push(`# 上游更新：${added.length + removed.length + renamed.length + newPages.length + changed.length} 项`);
  L.push('');
  L.push(`- 检查时间：${now}`);
  L.push(`- 对比基准：${base || '（首次运行，已建立基线）'}`);
  L.push(`- 本地已收录：${localTotal} 条（缺 ${Math.max(0, remoteTotal - localTotal)} 条）`);
  L.push(`- 上游词条：${remoteTotal} 条${added.length ? `，本次新增 ${added.length}` : ''}${changed.length ? `，本次修改 ${changed.length}` : ''}`);
  L.push(`- 订阅源：<${ORIGIN}/feed.xml>`);
  L.push('');

  if (changed.length) {
    L.push('## 上游修改了已有词条');
    L.push('');
    L.push('按 `lastmod` 判断。这些词条的解剖部件、API 或 demo 可能变了，本地译文**没有**自动改。');
    L.push('');
    for (const s of changed) L.push(`- \`${s}\` — <${ORIGIN}/${s}>`);
    L.push('');
  }

  if (feedNew.length) {
    L.push('## RSS 里的新公告');
    L.push('');
    for (const it of feedNew) {
      L.push(`- **${it.title}** · ${it.pubDate}`);
      L.push(`  - ${it.link}`);
    }
    L.push('');
  }

  if (added.length) {
    L.push('## 新增词条');
    L.push('');
    for (const r of added) {
      L.push(`### \`${r.slug}\``);
      if (!r.ok) {
        L.push('');
        L.push(`> 抓取详情失败：${r.error}。先打开 ${r.url} 看。`);
        L.push('');
        continue;
      }
      L.push('');
      L.push(`**${r.title}** — ${r.url}`);
      if (r.aka) L.push(`- 也叫：${r.aka}`);
      if (r.api) L.push(`- API：\`${r.api}\``);
      if (r.parts.length) {
        L.push('- 解剖：');
        r.parts.forEach((p, i) => L.push(`  ${i + 1}. ${p.name}${p.code ? ` \`${p.code}\`` : ''}`));
      }
      L.push('');
    }
  }

  if (renamed.length) {
    L.push('## 可能改名');
    L.push('');
    for (const r of renamed) L.push(`- \`${r.slug}\`：${r.from} → **${r.to}**`);
    L.push('');
  }

  if (removed.length) {
    L.push('## 上游已移除');
    L.push('');
    for (const s of removed) L.push(`- \`${s}\``);
    L.push('');
  }

  if (newPages.length) {
    L.push('## 新页面（非词条）');
    L.push('');
    for (const p of newPages) L.push(`- <${ORIGIN}${p}>`);
    L.push('');
  }

  if (failed.length) {
    L.push('## 抓取失败');
    L.push('');
    failed.forEach((f) => L.push(`- \`${f.slug}\`：${f.error}`));
    L.push('');
  }

  return L.join('\n');
}
