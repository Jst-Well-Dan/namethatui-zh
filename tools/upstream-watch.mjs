#!/usr/bin/env node
/**
 * 监控 namethatui.com 的新增词条 / 页面。
 *
 * 用法：
 *   node tools/upstream-watch.mjs                # 只检查，不写快照
 *   node tools/upstream-watch.mjs --update       # 检查并更新 tools/upstream-snapshot.json
 *   node tools/upstream-watch.mjs --markdown out.md --json out.json
 *
 * 退出码：0 = 无变化；2 = 有变化；3 = 抓取失败（网络/结构变了）
 *
 * 数据源：
 *   sitemap.xml —— 全量 URL（词条 + vs 对比 + styles 图鉴 + 其他页面）
 *   feed.xml    —— RSS，每条新词条带标题、链接、pubDate、一句话英文描述
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = path.join(ROOT, 'tools', 'upstream-snapshot.json');
const ORIGIN = 'https://namethatui.com';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, def = '') => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let proxyNoted = false;

/**
 * 上游站点对云主机 IP 会返回 403（Cloudflare），所以直连失败时自动改走 r.jina.ai 代理。
 * 代理用 x-return-format: html，返回的是原始 HTML/XML，正则解析照旧。
 * 设置 UPSTREAM_FORCE_PROXY=1 可跳过直连（在 Actions 里直连必失败，省一轮等待）。
 */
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
    if (!viaProxy && !proxyNoted) {
      // 直连成功，什么都不用做
    }
    return text;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url, { attempts = 2, timeout = 90_000 } = {}) {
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
    if (!viaProxy) {
      console.log(`[upstream] 直连失败（${lastErr?.message || lastErr}），改用 r.jina.ai 代理`);
    }
  }
  throw lastErr;
}

const strip = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

function parseSitemap(xml) {
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const terms = [];
  const pages = [];
  for (const u of urls) {
    const rel = u.replace(ORIGIN, '') || '/';
    const m = rel.match(/^\/(web|macos)\/([a-z0-9-]+)$/);
    if (m) terms.push(`${m[1]}/${m[2]}`);
    else if (rel !== '/') pages.push(rel);
  }
  return { terms: [...new Set(terms)], pages: [...new Set(pages)] };
}

function parseFeed(xml) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const block = m[1];
    const get = (tag) => {
      const r = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
      return r ? strip(r[1]) : '';
    };
    return { title: get('title'), link: get('link'), pubDate: get('pubDate'), description: get('description') };
  });
  return items;
}

/** 从词条详情页抽出英文参考资料，方便写中文条目 */
async function fetchTermRefs(slug) {
  const url = `${ORIGIN}/${slug}`;
  try {
    const html = await fetchText(url);
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const title = h1 ? strip(h1[1]) : slug;

    const akaM = html.match(/also called ([\s\S]{3,300}?)<\/p>/);
    const aka = akaM ? strip(akaM[1]) : '';

    let api = '';
    const afterH1 = html.slice(html.indexOf('</h1>'), html.indexOf('</h1>') + 1600);
    if (afterH1) {
      const txt = strip(afterH1).slice(0, 400);
      const m = txt.match(/\/\s*([^/<>]{2,140}?)\s*\//) || txt.match(/\/\s*([^/<>]{2,140}?)\s*\//);
      if (m) api = m[1].trim();
    }

    const parts = [...html.matchAll(/<li id="part-[^"]*"([\s\S]*?)<\/li>/g)].map((m) => {
      const b = m[1];
      const name = b.match(/font-medium">([\s\S]*?)<\/span>/);
      const code = b.match(/<code[^>]*>([\s\S]*?)<\/code>/);
      const gloss = b.match(/text-muted-foreground">([\s\S]*?)<\/p>/);
      return { name: name ? strip(name[1]) : '', code: code ? strip(code[1]) : '', gloss: gloss ? strip(gloss[1]) : '' };
    });

    const codeRows = [];
    const tableM = html.match(/>In code<\/h2>([\s\S]*?)<\/table>/);
    if (tableM) {
      for (const row of tableM[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
        const tds = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((t) => strip(t[1]));
        if (tds.length >= 2) codeRows.push({ k: tds[0], v: tds[1], note: tds[2] || '' });
      }
    }
    return { slug, url, title, aka, api, parts, code: codeRows, ok: true };
  } catch (e) {
    return { slug, url, ok: false, error: String(e.message || e) };
  }
}

function loadSnapshot() {
  try {
    return JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'));
  } catch {
    return null;
  }
}

function mdReport({ now, base, added, removed, renamed, newPages, feedNew, failed, remoteTotal, localTotal }) {
  const L = [];
  L.push(`# 上游更新：${added.length + removed.length + renamed.length + newPages.length} 项`);
  L.push('');
  L.push(`- 检查时间：${now}`);
  L.push(`- 对比基准：${base || '（首次运行，已建立基线）'}`);
  L.push(`- 本地已收录：${localTotal} 条（缺 ${Math.max(0, remoteTotal - localTotal)} 条）`);
  L.push(`- 上游词条：${base ? `${remoteTotal} 条` : `${remoteTotal} 条（已建基线）`}${added.length ? `，本次新增 ${added.length}` : ''}`);
  L.push(`- 订阅源：<${ORIGIN}/feed.xml>`);
  L.push('');

  if (feedNew.length) {
    L.push('## RSS 里的新公告');
    L.push('');
    for (const it of feedNew) {
      L.push(`- **${it.title}** · ${it.pubDate}`);
      L.push(`  - ${it.link}`);
      if (it.description) L.push(`  - ${it.description}`);
    }
    L.push('');
  }

  if (added.length) {
    L.push('## 新增词条（需要补中文条目）');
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
      if (r.code.length) {
        L.push('- 代码名称：');
        r.code.forEach((c) => L.push(`  - ${c.k}：\`${c.v}\`${c.note ? `（${c.note}）` : ''}`));
      }
      L.push('');
      L.push('可粘贴到 `content/chunk-*.json` 的骨架：');
      L.push('');
      L.push('```json');
      L.push(
        JSON.stringify(
          {
            slug: r.slug,
            zh: '【待译】',
            en: r.title,
            aka: r.aka ? r.aka.split(',').map((s) => s.trim()) : [],
            tag: '【一句话描述】',
            def: '【2–3 句中文定义】',
            phrases: ['【你会怎么描述它】'],
            parts: r.parts.map((p) => ({ n: `${p.name}（待定中文）`, g: p.gloss || '【注解】' })),
            prompt: '【给 AI 的实现指令】',
            debug: '【排查指令】现象是：',
          },
          null,
          2
        )
      );
      L.push('```');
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
    L.push('## 新页面（非词条，可选跟进）');
    L.push('');
    for (const p of newPages) L.push(`- <${ORIGIN}${p}>`);
    L.push('');
  }

  if (failed.length) {
    L.push('## 抓取失败');
    L.push('');
    failed.forEach((f) => L.push(`- \`${f}\`：${'error' in f ? f.error : 'unknown'}`));
    L.push('');
  }

  L.push('---');
  L.push('');
  L.push('处理完后：改 `content/chunk-*.json` → `python build.py` → push。');
  return L.join('\n');
}

async function main() {
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const snapshot = loadSnapshot();

  let sitemapXml, feedXml;
  try {
    sitemapXml = await fetchText(`${ORIGIN}/sitemap.xml`);
    feedXml = await fetchText(`${ORIGIN}/feed.xml`);
  } catch (e) {
    console.error(`[upstream] 抓取失败：${e.message || e}`);
    process.exit(3);
  }

  const remote = parseSitemap(sitemapXml);
  const feed = parseFeed(feedXml);
  const feedBySlug = new Map();
  for (const it of feed) {
    const m = it.link.match(/\/(web|macos)\/([a-z0-9-]+)$/);
    if (m) feedBySlug.set(`${m[1]}/${m[2]}`, it);
  }

  const isBaseline = !snapshot;
  const base = snapshot ? snapshot.lastChecked : null;
  const known = new Set(Object.keys(snapshot?.terms || {}));
  const knownPages = new Set(snapshot?.pages || []);

  const addedSlugs = isBaseline ? [] : remote.terms.filter((s) => !known.has(s));
  const removed = [...known].filter((s) => !remote.terms.includes(s));
  const newPages = isBaseline ? [] : remote.pages.filter((p) => !knownPages.has(p));

  // 快照里存过标题的，检查是否被上游改名
  const renamed = [];
  if (snapshot?.titles) {
    for (const [slug, oldTitle] of Object.entries(snapshot.titles)) {
      const it = feedBySlug.get(slug);
      if (it && it.title && oldTitle && it.title !== oldTitle) renamed.push({ slug, from: oldTitle, to: it.title });
    }
  }

  // RSS 中比上次检查更新的条目
  const lastCheckMs = base ? Date.parse(base) : 0;
  const feedNew = snapshot
    ? feed.filter((it) => it.pubDate && Date.parse(it.pubDate) > lastCheckMs)
    : [];

  // 首次运行只建基线，不去抓 101 个详情页
  const toFetch = isBaseline ? [] : addedSlugs.slice(0, 12);
  const added = [];
  for (let i = 0; i < toFetch.length; i += 3) {
    added.push(...(await Promise.all(toFetch.slice(i, i + 3).map(fetchTermRefs))));
  }

  const changed = !isBaseline && added.length + removed.length + renamed.length + newPages.length > 0;

  console.log(`[upstream] 词条 ${remote.terms.length}（web ${remote.terms.filter((s) => s.startsWith('web/')).length} / macos ${remote.terms.filter((s) => s.startsWith('macos/')).length}）`);
  console.log(`[upstream] 新增 ${added.length} · 移除 ${removed.length} · 改名 ${renamed.length} · 新页面 ${newPages.length} · RSS 新公告 ${feedNew.length}`);
  if (added.length) console.log(`[upstream] 新增：${added.map((a) => a.slug).join(', ')}`);
  if (newPages.length) console.log(`[upstream] 新页面：${newPages.join(', ')}`);

  const localTotal = (() => {
    let n = 0;
    for (const f of fs.readdirSync(path.join(ROOT, 'data')).filter((x) => x.startsWith('terms-'))) {
      const t = fs.readFileSync(path.join(ROOT, 'data', f), 'utf8');
      n += (t.match(/"slug":\s*"/g) || []).length;
    }
    return n;
  })();
  const report = mdReport({ now, base, added, removed, renamed, newPages, feedNew, failed: added.filter((a) => !a.ok), remoteTotal: remote.terms.length, localTotal });

  const mdOut = opt('--markdown');
  if (mdOut) {
    fs.mkdirSync(path.dirname(path.resolve(mdOut)), { recursive: true });
    fs.writeFileSync(mdOut, report, 'utf8');
    console.log(`[upstream] 报告写入 ${mdOut}`);
  }

  const jsonOut = opt('--json');
  if (jsonOut) {
    fs.writeFileSync(
      jsonOut,
      JSON.stringify({ now, base, changed, added: added.map((a) => a.slug), removed, renamed, newPages, feedNew }, null, 2),
      'utf8'
    );
  }

  if (flag('--update')) {
    const terms = {};
    for (const s of remote.terms) terms[s] = snapshot?.terms?.[s] || now;
    const titles = { ...(snapshot?.titles || {}) };
    for (const [slug, it] of feedBySlug) if (it.title) titles[slug] = it.title;
    fs.writeFileSync(
      SNAPSHOT,
      JSON.stringify({ lastChecked: now, terms, titles, pages: remote.pages }, null, 2) + '\n',
      'utf8'
    );
    console.log(`[upstream] 快照已更新：${SNAPSHOT}`);
  } else if (!snapshot) {
    console.log('[upstream] 还没有快照，用 --update 建基线');
  }

  process.exit(changed ? 2 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(3);
});
