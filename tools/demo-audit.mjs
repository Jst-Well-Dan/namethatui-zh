#!/usr/bin/env node
/**
 * Demo 漂移审计：把「我们自绘的 demo」和「原站的 demo」放在同一把尺子下量。
 *
 * 产出 tools/demo-drift.json（+ 打印摘要），每个词条三档之一：
 *   motion-drift    —— 原站 demo 的动效有真实时序数值（linear() / transition-duration /
 *                      命名 keyframes），我们的 demo 里没有这些数值。动效本身是内容，必修。
 *   structure-drift —— 原站 demo 标了几个部件，我们标了几个，对不上。择修。
 *   shape-gap       —— 元素数量差 3 倍以上，只是记录，不追（视觉语言本来就不同）。
 *   ok              —— 结构一致、无时序真值。
 *
 * 顺带把原站的曲线/时长抽出来存进 JSON —— 这就是后面 motion.json 的原料。
 *
 * 用法：
 *   node tools/demo-audit.mjs                  # 走本地缓存，缺的才抓
 *   node tools/demo-audit.mjs --refresh        # 全部重抓
 *   node tools/demo-audit.mjs --only web/spring
 *   node tools/demo-audit.mjs --concurrency 6
 *
 * 缓存：.cache/upstream/<platform>__<slug>.html（已在 .gitignore）
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, ORIGIN, fetchText } from './lib/upstream.mjs';

const args = process.argv.slice(2);
const has = (n) => args.includes(n);
const opt = (n, d = '') => {
  const i = args.indexOf(n);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};

const CACHE = path.join(ROOT, '.cache', 'upstream');
const REF = path.join(ROOT, 'content', '_ref.json');
const REF_ANATOMY = (() => {
  const map = new Map();
  for (const e of JSON.parse(fs.readFileSync(REF, 'utf8'))) map.set(e.slug, (e.anatomy || []).length);
  return map;
})();
const refAnatomy = (slug) => REF_ANATOMY.get(slug);

/* 我们自己的 CSS 里已经落地的曲线（motion.css 由上游抽取，style.css 手写） */
const normCurve = (c) => {
  const m = String(c).match(/^([\w-]+)\((.*)\)$/);
  if (!m) return String(c).replace(/\s+/g, '');
  const nums = m[2].split(',').map((s) => {
    const n = parseFloat(s);
    return Number.isNaN(n) ? s.trim() : String(Number(n.toFixed(4)));
  });
  return `${m[1]}(${nums.join(',')})`;
};
const CURVE_SCAN = /(linear\([^)"]+\)|cubic-bezier\([^)"]+\))/g;
const LOCAL_CURVES = new Set();
/** 我们样式表里带 animation 的选择器用到的类名 */
const ANIM_CLASSES = new Set();
for (const f of ['style.css', 'motion.css']) {
  const p = path.join(ROOT, 'assets', f);
  if (!fs.existsSync(p)) continue;
  const css = fs.readFileSync(p, 'utf8');
  for (const m of css.matchAll(CURVE_SCAN)) LOCAL_CURVES.add(normCurve(m[1]));
  if (f !== 'style.css') continue;
  for (const rule of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!/animation\s*:|var\(--motion-/.test(rule[2])) continue;
    for (const c of rule[1].matchAll(/\.([\w-]+)/g)) ANIM_CLASSES.add(c[1]);
  }
}
const OUT_JSON = opt('--out') ? path.resolve(ROOT, opt('--out')) : path.join(ROOT, 'tools', 'demo-drift.json');
const OUT_MD = OUT_JSON.replace(/\.json$/, '.md');
const CONCURRENCY = Math.max(1, Math.min(8, parseInt(opt('--concurrency', '4'), 10) || 4));

/* ------------------------------- 本地词条 + demo ------------------------------- */

function loadLocal() {
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  const files = [
    ...fs
      .readdirSync(path.join(ROOT, 'data'))
      .filter((f) => /^terms-\d+\.js$/.test(f))
      .sort((a, b) => (parseInt(a.match(/\d+/)) || 0) - (parseInt(b.match(/\d+/)) || 0))
      .map((f) => path.join(ROOT, 'data', f)),
    path.join(ROOT, 'assets', 'demos-extra.js'),
    path.join(ROOT, 'assets', 'demos.js'),
  ];
  for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
  if (!ctx.NTUI_TERMS || !ctx.NTUI_DEMOS) throw new Error('数据或 demo 加载失败');
  return { terms: ctx.NTUI_TERMS, demos: ctx.NTUI_DEMOS };
}

/* --------------------------------- 抓取 --------------------------------- */

const cachePath = (slug) => path.join(CACHE, slug.replace('/', '__') + '.html');

async function pageHTML(slug) {
  const file = cachePath(slug);
  if (!has('--refresh') && fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf8');
    if (html.length > 5000) return { html, cached: true };
  }
  const html = await fetchText(`${ORIGIN}/${slug}`);
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
  return { html, cached: false };
}

/* ------------------------------ 抠出 demo 容器 ------------------------------ */

function extractDemo(html) {
  const m = /<div[^>]*\bclass="demo-mat[^"]*"/.exec(html);
  if (!m) return null;
  const start = m.index;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = start;
  let depth = 0;
  let mm;
  while ((mm = re.exec(html))) {
    if (mm[0] === '</div>') depth--;
    else depth++;
    if (depth === 0) return html.slice(start, mm.index + 6);
  }
  return html.slice(start, start + 40000);
}

const uniq = (a) => [...new Set(a)];
const count = (h, s) => h.split(s).length - 1;
const clean = (s) => s.replace(/\s+/g, '');

const CURVE_RE = /(linear\([^)"]+\)|cubic-bezier\([^)"]+\))/g;
const DUR_RE = /transition-duration:(\d+)ms/g;
const ANIMCLS_RE = /\banimate-[a-z0-9[\]()_,.-]+/gi;
const NAMED_RE = /ntui-(?:ping|typing|shimmer|spin|pulse)|shimmer-sweep|marquee-scroll|caret-blink|dock-bounce|tw-shimmer/g;

function upstreamFp(demo) {
  const badges = [...demo.matchAll(/aria-label="Part (\d+):\s*([^"\\]*)/g)].map((m) => ({
    n: +m[1],
    name: m[2].trim(),
  }));
  return {
    elems: [...demo.matchAll(/<([a-zA-Z][\w-]*)/g)].length,
    badges,
    rings: count(demo, 'ntui-ring'),
    curves: uniq([...demo.matchAll(CURVE_RE)].map((m) => clean(m[1]))).filter((c) => /^[\d.,\s()-]+$/.test(c.slice(c.indexOf('(') + 1, -1))),
    durations: uniq([...demo.matchAll(DUR_RE)].map((m) => +m[1])),
    animClasses: uniq([...demo.matchAll(ANIMCLS_RE)].map((m) => m[0])),
    named: uniq([...demo.matchAll(NAMED_RE)].map((m) => m[0])),
  };
}

function localFp(html) {
  const parts = uniq([...html.matchAll(/data-part="(\d+)"/g)].map((m) => +m[1])).sort((a, b) => a - b);
  const curves = uniq([...html.matchAll(CURVE_RE)].map((m) => clean(m[1])));
  const durations = uniq([...html.matchAll(DUR_RE)].map((m) => +m[1]));
  const animated =
    /\banimation:|\.animation-duration|var\(--motion-|\bdm-marquee\b|\bdm-typing\b|\bdm-spinner\b|\bdm-toast\b|\bdm-dot\b|\bdm-runs\b|\bping\b|\bsku-|\bball (?:linear|ease|spring)\b/.test(
      html
    ) ||
    [...html.matchAll(/class="([^"]+)"/g)].some((m) => m[1].split(/\s+/).some((c) => ANIM_CLASSES.has(c)));
  return {
    elems: [...html.matchAll(/<([a-zA-Z][\w-]*)/g)].length,
    parts,
    curves,
    durations,
    animated,
  };
}

/* --------------------------------- 判定 --------------------------------- */

/** 词条本身讲的就是时间轴吗（用我们自己的中文文案做信号，只用于分档） */
const MOTION_WORD = /动效|动画|过渡|缓动|回弹|延迟|循环|滚动|打字|脉冲|加载|缓入|缓出|时长/;
/** 原站这些命名 keyframes 的存在，说明动效是 demo 的主角 */
const MOTION_SUBJECT_ANIM = /marquee-scroll|ntui-typing|caret-blink|shimmer-sweep|dock-bounce/;

function motionTier(term, up) {
  const text = `${term.tag || ''}${term.def || ''}${(term.phrases || []).join('')}`;
  const hasPhysics = up.curves.some((c) => c.startsWith('linear('));
  const longDur = Math.max(0, ...up.durations) >= 600;
  const namedSubject = up.named.some((n) => MOTION_SUBJECT_ANIM.test(n));
  if (hasPhysics || longDur || namedSubject || MOTION_WORD.test(text)) return 'A';
  return 'B';
}

function verdictOf(term, refAnatomy, up, lo) {
  const content = (term.parts || []).length; // 中文条目写了几个部件
  const marked = lo.partsNum;
  const orphan = marked.filter((n) => n > content);
  const unmarked = Array.from({ length: content }, (_, i) => i + 1).filter((n) => !marked.includes(n));

  const upMotion = up.curves.length || up.durations.length || up.animClasses.length || up.named.length;
  const missingCurves = up.curves.filter((c) => !lo.curves.some((x) => normCurve(x) === normCurve(c)) && !LOCAL_CURVES.has(normCurve(c)));

  const reasons = [];
  let verdict = 'ok';

  /* 第一层：内容。中文条目的部件数必须等于 _ref.json 的解剖条目数 */
  if (refAnatomy !== content) {
    verdict = 'content-drift';
    reasons.push(
      refAnatomy === 0
        ? `上游没有解剖部件，我们自造了 ${content} 条（部件没有 API 符号）`
        : `解剖条目：_ref 有 ${refAnatomy} 条，中文条目写了 ${content} 条`
    );
  }

  /* 第二层：动效。原站 demo 里的时序数值必须能在我们的 demo 里找到 */
  if (missingCurves.length || (upMotion && !lo.animated)) {
    if (verdict === 'ok') verdict = 'motion-drift';
    if (missingCurves.length) reasons.push(`缺时序数值：${missingCurves.map((c) => trunc(c, 44)).join(' , ')}`);
    else reasons.push(`原站有动效（${[...up.animClasses, ...up.named].slice(0, 2).join(' / ') || 'transition'}），我们没有`);
  }

  /* 第三层：绘制。demo 里不能出现解剖列表不存在的编号（点了没去处） */
  if (orphan.length) {
    if (verdict === 'ok') verdict = 'structure-drift';
    reasons.push(`图里标了解剖不存在的编号 ${orphan.join(',')}（只有 ${content} 条）`);
  }

  /* 软信号：有解剖条目但图上没标。原站自己也做不到 100%，不算错 */
  if (!orphan.length && unmarked.length) reasons.push(`（软）编号 ${unmarked.join(',')} 图上没标`);

  if (verdict === 'ok' && (up.elems >= lo.elems * 3 || lo.elems >= up.elems * 3)) {
    verdict = 'shape-gap';
    const ratio = (Math.max(up.elems, lo.elems) / Math.max(1, Math.min(up.elems, lo.elems))).toFixed(1);
    reasons.push(
      up.elems > lo.elems
        ? `构图：原站 ${up.elems} 个元素，我们 ${lo.elems} 个（原站细 ${ratio} 倍）`
        : `构图：原站 ${up.elems} 个元素，我们 ${lo.elems} 个（我们多 ${ratio} 倍）`
    );
  }

  return { verdict, reasons, orphan, unmarked, content, refAnatomy };
}

const trunc = (s, n) => (s.length > n ? s.slice(0, n) + '…' : s);

/* ---------------------------------- 主流程 ---------------------------------- */

async function main() {
  const { terms, demos } = loadLocal();
  // --only 支持逗号分隔的 slug 列表（CI 只审计上游改过的词条）
  const only = opt('--only', '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
  let list = terms;
  if (only.length) {
    const wanted = new Set();
    for (const o of only) {
      const hit = terms.filter((t) => t.slug === o || t.slug.endsWith('/' + o));
      if (!hit.length) console.warn(`  ! 跳过未知 slug：${o}`);
      hit.forEach((t) => wanted.add(t.slug));
    }
    list = terms.filter((t) => wanted.has(t.slug));
    if (!list.length) {
      console.log('没有需要审计的词条（上游本次没有改动）');
      process.exit(0);
    }
  }

  const rows = [];
  let done = 0;
  const startedAt = Date.now();

  async function worker(queue) {
    while (queue.length) {
      const term = queue.shift();
      const localHTML = (() => {
        try {
          return demos.render(term);
        } catch (e) {
          return '';
        }
      })();
      const lo = localFp(localHTML);
      let up = null;
      let err = '';
      try {
        const { html } = await pageHTML(term.slug);
        const demo = extractDemo(html);
        if (!demo) err = '页面上没找到 demo-mat 容器';
        else up = upstreamFp(demo);
      } catch (e) {
        err = String(e.message || e);
      }
      const judged = up
        ? { ...verdictOf(term, refAnatomy(term.slug), up, { ...lo, partsNum: lo.parts }), tier: motionTier(term, up) }
        : { verdict: 'unreachable', reasons: [err], tier: '' };
      rows.push({
        slug: term.slug,
        platform: term.platform,
        zh: term.zh || '',
        en: term.en || '',
        verdict: judged.verdict,
        tier: judged.tier,
        reasons: judged.reasons,
        anatomyParts: (term.parts || []).length,
        refParts: refAnatomy(term.slug),
        upstreamParts: up ? up.badges.length : null,
        upstream: up,
        local: { parts: lo.parts.length, elems: lo.elems, animated: lo.animated, curves: lo.curves },
      });
      done++;
      if (done % 10 === 0 || done === list.length) {
        process.stderr.write(`\r  抓取 ${done}/${list.length} …`);
      }
    }
  }

  const queue = [...list];
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));
  process.stderr.write('\n');

  const order = { 'content-drift': 0, 'motion-drift': 1, 'structure-drift': 2, 'shape-gap': 3, unreachable: 4, ok: 5 };
  rows.sort((a, b) => {
    if (a.verdict !== b.verdict) return order[a.verdict] - order[b.verdict];
    if (a.verdict === 'shape-gap') {
      const ra = a.upstream ? a.upstream.elems / Math.max(1, a.local.elems) : 0;
      const rb = b.upstream ? b.upstream.elems / Math.max(1, b.local.elems) : 0;
      return Math.max(ra, 1 / ra) < Math.max(rb, 1 / rb) ? 1 : -1;
    }
    return a.slug.localeCompare(b.slug);
  });

  const counts = rows.reduce((acc, r) => ((acc[r.verdict] = (acc[r.verdict] || 0) + 1), acc), {});
  const mdA = rows.filter((r) => r.verdict === 'motion-drift' && r.tier === 'A');
  const mdB = rows.filter((r) => r.verdict === 'motion-drift' && r.tier !== 'A');
  // 数据层校验：_ref.json 的解剖条目数是否等于上游 demo 的标号数
  const dataMismatch = rows.filter((r) => r.upstream && r.refParts !== r.upstreamParts);
  const payload = {
    generatedAt: new Date().toISOString(),
    origin: ORIGIN,
    total: rows.length,
    counts,
    dataLayer: { pages: rows.filter((r) => r.upstream).length, anatomyMismatch: dataMismatch.length },
    terms: rows,
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  /* markdown 报告 */
  const L = [];
  L.push(`# Demo 漂移报告`);
  L.push('');
  L.push(`生成时间：${payload.generatedAt}　合计 ${rows.length} 条　耗时 ${Math.round((Date.now() - startedAt) / 1000)}s`);
  L.push('');
  L.push(`| 判定 | 条数 | 含义 |`);
  L.push(`| --- | --- | --- |`);
  L.push(`| content-drift | ${counts['content-drift'] || 0} | 中文条目的部件数与 _ref 解剖条目数不符 —— 先修内容 |`);
  L.push(`| motion-drift（A） | ${mdA.length} | 词条讲的就是时间轴，数值必须照抄 —— 必修 |`);
  L.push(`| motion-drift（B） | ${mdB.length} | 只有 hover/进场这类微过渡数值，待判断 |`);
  L.push(`| structure-drift | ${counts['structure-drift'] || 0} | demo 标了不存在的解剖编号 —— 点了没去处 |`);
  L.push(`| shape-gap | ${counts['shape-gap'] || 0} | 元素量差 3 倍以上 —— 只记录 |`);
  L.push(`| ok | ${counts.ok || 0} | 结构一致、无时序真值 |`);
  L.push('');
  if (only.length) {
    L.push('## 本次审计的词条（上游 lastmod 有变）');
    L.push('');
    L.push(`| slug | 判定 | 说明 |`);
    L.push(`| --- | --- | --- |`);
    for (const r of rows) L.push(`| \`${r.slug}\` | ${r.verdict} | ${r.reasons[0] || '上游变了，但没有影响我们这边的结构或数值'} |`);
    L.push('');
  }
  L.push(`**数据层**：成功取到 demo 的页面 ${payload.dataLayer.pages}/${rows.length}，` +
    `_ref.json 解剖条目数与上游标号数不符的 ${payload.dataLayer.anatomyMismatch} 条` +
    (dataMismatch.length ? `（${dataMismatch.map((r) => `${r.slug} ${r.refParts}≠${r.upstreamParts}`).join('，')}）` : '') +
    '。');
  L.push('');
  for (const key of ['content-drift', 'motion-drift', 'structure-drift', 'shape-gap', 'unreachable']) {
    const group = rows.filter((r) => r.verdict === key);
    if (!group.length) continue;
    L.push(`## ${key}（${group.length}）`);
    L.push('');
    L.push(`| slug | 中文名 | 档 | 原因 |`);
    L.push(`| --- | --- | --- | --- |`);
    for (const r of group) L.push(`| \`${r.slug}\` | ${r.zh} | ${r.tier || '—'} | ${r.reasons.join('；') || '—'} |`);
    L.push('');
  }
  fs.writeFileSync(OUT_MD, L.join('\n'), 'utf8');

  /* 控制台摘要 */
  console.log('');
  console.log('判定分布：', counts);
  console.log(`数据层：页面 ${payload.dataLayer.pages}/${rows.length}，解剖条目数不符 ${payload.dataLayer.anatomyMismatch} 条`);
  console.log('');
  const cd = rows.filter((r) => r.verdict === 'content-drift');
  if (cd.length) {
    console.log('content-drift（先修内容）：');
    for (const r of cd) console.log(`  · ${r.slug.padEnd(28)} ${r.reasons[0]}`);
    console.log('');
  }
  const md = rows.filter((r) => r.verdict === 'motion-drift');
  for (const tier of ['A', 'B']) {
    const group = md.filter((r) => r.tier === tier);
    if (!group.length) continue;
    console.log(`motion-drift ${tier} 档（${tier === 'A' ? '必修' : '待判断'}）：`);
    for (const r of group) console.log(`  · ${r.slug.padEnd(28)} ${r.reasons.join('；')}`);
    console.log('');
  }
  const sd = rows.filter((r) => r.verdict === 'structure-drift');
  if (sd.length) {
    console.log('structure-drift（点了没去处）：');
    for (const r of sd) console.log(`  · ${r.slug.padEnd(28)} ${r.reasons.join('；')}`);
    console.log('');
  }
  console.log(`已写入 ${path.relative(ROOT, OUT_JSON)} 和 ${path.relative(ROOT, OUT_MD)}`);
}

main().catch((e) => {
  console.error('\n审计失败：', e);
  process.exit(1);
});
