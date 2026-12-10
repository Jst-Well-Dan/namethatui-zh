#!/usr/bin/env node
/**
 * 上游 demo 快照移植：把 .cache/upstream 里抓到的渲染后 DOM 的 demo-mat
 * 原样搬成我们自己的 demo，并只带用得到的 Tailwind 规则（全部作用域到 .ntui-up）。
 *
 *   node tools/port-demo.mjs web/floating-pill-bar
 *   node tools/port-demo.mjs web/floating-pill-bar macos/dock   # 多条一起
 *   node tools/port-demo.mjs --all                              # 全量（101 条）
 *
 * 产出：
 *   assets/upstream-demos.js   window.NTUI_UP[slug] = '<html>'
 *   assets/upstream-demo.css   白名单 CSS，选择器全部以 .ntui-up 打头
 *
 * 约定：
 *   - 只做静态快照，上游的 React 交互不会跟过来（试点阶段接受）。
 *   - 部件徽章（aria-label="Part N: …"）不改样式，但给对应的 ntui-ring 目标加
 *     data-part="N"，接上我们已有的解剖悬停高亮。
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/upstream.mjs';

const CACHE = path.join(ROOT, '.cache', 'upstream');
const SITE_CSS = path.join(ROOT, 'assets', 'style.css');
const OUT_JS = path.join(ROOT, 'assets', 'upstream-demos.js');
const OUT_CSS = path.join(ROOT, 'assets', 'upstream-demo.css');

const args = process.argv.slice(2);
const all = args.includes('--all');
const slugs = args.filter((a) => !a.startsWith('--'));

if (!slugs.length && !all) {
  console.error('用法: node tools/port-demo.mjs <slug…> | --all');
  process.exit(1);
}

/* ------------------------------ 找缓存 CSS ------------------------------ */
const cssFile = fs
  .readdirSync(CACHE)
  .filter((f) => f.startsWith('__css__'))
  .map((f) => ({ f, size: fs.statSync(path.join(CACHE, f)).size }))
  .sort((a, b) => b.size - a.size)[0]?.f;
if (!cssFile) throw new Error('没找到上游 CSS 缓存');
const CSS_SRC = fs.readFileSync(path.join(CACHE, cssFile), 'utf8');

/* ------------------------------- 取 demo-mat ------------------------------- */
function cachePath(slug) {
  const [plat, name] = slug.split('/');
  return path.join(CACHE, `${plat}__${name}.html`);
}

function extractMat(html, slug) {
  const start = html.indexOf('<div class="demo-mat');
  if (start < 0) throw new Error(`${slug}: 页面里没有 demo-mat`);
  let depth = 0;
  for (const m of html.slice(start).matchAll(/<div\b|<\/div>/g)) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start, start + m.index + m[0].length);
  }
  throw new Error(`${slug}: demo-mat 没闭合`);
}

/* ------------------------------- HTML 清洗 ------------------------------- */
const decodeAttr = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

/** 把 aria-label="Part N: …" 的编号按钮映射到附近的 ntui-ring 目标上
 *  1) 自己或祖先带 ntui-ring / ntui-ring-inset → 就是它；
 *  2) 否则在同一父节点下找最近的带环兄弟（上游「折叠按钮」就是这么挂的）。
 */
function wireParts(html) {
  const tags = [...html.matchAll(/<\/?[a-zA-Z][^>]*>/g)];
  const stack = [];
  const patches = [];
  const patchesTag = [];

  /** 找 target 内部第一个「带环且还没被别的部件占用」的元素（用于部件嵌在另一个部件里） */
  const interned = new Map(); // start → entry，保证同一个标签只有一份对象
  function intern(entry) {
    const hit = interned.get(entry.start);
    if (hit) return hit;
    interned.set(entry.start, entry);
    return entry;
  }

  function innerRing(entry) {
    let depth = 0;
    for (let i = entry.tagIdx + 1; i < tags.length; i++) {
      const raw = tags[i][0];
      if (raw[1] === '/') {
        if (depth === 0) return null;
        depth--;
        continue;
      }
      if (/\/>$/.test(raw)) continue;
      depth++;
      if (/ntui-ring(-inset)?\b/.test(raw) && !raw.includes('data-part=')) {
        return intern(stack.find((e) => e.tagIdx === i) || { start: tags[i].index, end: tags[i].index + raw.length, raw, tagIdx: i });
      }
    }
    return null;
  }

  for (let ti = 0; ti < tags.length; ti++) {
    const t = tags[ti];
    const isClose = t[0][0] === '<' && t[0][1] === '/';
    if (isClose) {
      stack.pop();
      continue;
    }
    const selfClose = /\/>$/.test(t[0]);
    const part = t[0].match(/aria-label="Part (\d+):/);
    if (part) {
      const n = part[1];
      // 给徽章挂上 data-goto，点了就高亮右侧对应解剖条目（app.js 已有这套逻辑）
      if (!/data-goto=/.test(t[0])) {
        const patched = t[0].replace(/<button/, `<button data-goto="${n}"`);
        patchesTag.push({ start: t.index, end: t.index + t[0].length, tag: patched });
        t[0] = patched;
      }
      // 先看同父的带环兄弟（折叠按钮的徽章是它的兄弟），再往上找带环祖先
      let target = stack[stack.length - 1]?.prev?.[0] || null;
      for (let k = stack.length - 1; k >= 0 && !target; k--) {
        if (/ntui-ring(-inset)?\b/.test(stack[k].raw)) target = stack[k];
      }
      // 上游没标 ntui-ring 的部件（约 48 条 demo）不猜目标：猜出来的十有八九是
      // 徽章自己的 absolute 外壳（16×16），圈上去比不亮更糟。这类缺口由下面的
      //「部件覆盖」自检报出来，需要时再单独加白名单。
      // 兄弟已经被别的部件占了（比如快捷键徽章挂在整行按钮上，而那行是 part 3），
      // 就下钻到它内部第一个还没被占用的带环元素（这里就是行尾的 <kbd>）
      if (target && target.raw.includes('data-part=')) target = innerRing(target) || target;
      if (target) {
        // 同一个元素可能被两个部件共用（比如 macOS 程序坞的角标既是 1 又是 2），
        // 这时写成 data-part="1 2"，app.js 用 [data-part~="n"] 取
        const cur = target.raw;
        const had = cur.match(/data-part="([^"]*)"/);
        const raw = had
          ? cur.replace(/data-part="[^"]*"/, `data-part="${[...new Set([...had[1].split(/\s+/).filter(Boolean), n])].join(' ')}"`)
          : cur.replace(/(class="[^"]*")/, `$1 data-part="${n}"`);
        if (process.env.DEBUG_PARTS) {
          console.error(`[part ${n}] target=${cur.slice(0, 70)} | changed=${raw !== cur}`);
        }
        if (raw !== cur) {
          patches.push({ start: target.start, end: target.end, raw });
          target.raw = raw;
        }
      }
    }
    if (selfClose) continue;
    const entry = intern({ start: t.index, end: t.index + t[0].length, raw: t[0], prev: null, tagIdx: ti });
    const parent = stack[stack.length - 1];
    if (parent) {
      parent.children = parent.children || [];
      entry.prev = parent.children.filter((c) => /ntui-ring(-inset)?\b/.test(c.raw)).reverse();
      parent.children.push(entry);
    }
    stack.push(entry);
  }
  let out = html;
  // 同一个标签可能被多个部件先后打补丁（data-part="1 2"），只保留最后一次；
  // 否则两条补丁改同一个区间会让后面的偏移全部错位
  const byStart = new Map();
  for (const p of [...patches.map((p) => ({ start: p.start, end: p.end, tag: p.raw })), ...patchesTag]) {
    byStart.set(p.start, p);
  }
  const allPatches = [...byStart.values()].sort((a, b) => b.start - a.start);
  for (const p of allPatches) out = out.slice(0, p.start) + p.tag + out.slice(p.end);
  return { html: out, parts: patches.length };
}

function sanitize(raw) {
  let html = raw;
  // class 属性里的实体还原（Tailwind 的 [&::-webkit-scrollbar] 会被转义成 &amp;）
  html = html.replace(/class="([^"]*)"/g, (_, v) => `class="${decodeAttr(v)}"`);
  // data-link / aria-current / data-toggle 是交互钩子，留着（app.js 靠它们还原原站行为）
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  return html;
}

/* ------------------------------- CSS 解析 ------------------------------- */
/** 单遍扫描：按花括号深度收集叶子规则，@layer 丢掉，@media/@supports 留作上下文。
 *  比递归下降抗造 —— 压缩文件里出现一个怪字符也不会把后半截全吞掉。 */
function scanRules(src) {
  const rules = [];
  const stack = [];
  const pushBlock = (prelude, start) => stack.push({ prelude, start, child: false });
  const escapedAt = (k) => {
    let n = 0;
    while (k - 1 - n >= 0 && src[k - 1 - n] === '\\') n++;
    return n % 2 === 1;
  };
  let buf = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    // 选择器里的 \' 是转义引号，不能当字符串开头
    if ((c === '"' || c === "'") && !escapedAt(i)) {
      const q = c;
      let j = i + 1;
      while (j < src.length && src[j] !== q) {
        if (src[j] === '\\') j++;
        j++;
      }
      buf += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const j = src.indexOf('*/', i + 2);
      i = j < 0 ? src.length : j + 2;
      continue;
    }
    if (c === '{') {
      const prelude = buf.trim();
      if (stack.length) stack[stack.length - 1].child = true;
      pushBlock(prelude, i);
      buf = '';
      i++;
      continue;
    }
    if (c === '}') {
      const block = stack.pop();
      if (block && !block.child) {
        const body = src.slice(block.start + 1, i);
        if (block.prelude && !block.prelude.startsWith('@property') && !block.prelude.startsWith('@font-face')) {
          const ctx = stack.map((b) => b.prelude).filter((p) => /^@(media|supports|container|scope)/.test(p));
          rules.push({ prelude: block.prelude, body, ctx, keyframes: /^@keyframes/.test(block.prelude) });
        }
      }
      buf = '';
      i++;
      continue;
    }
    if (c === ';') {
      buf = '';
      i++;
      continue;
    }
    buf += c;
    i++;
  }
  return rules;
}

const RULES = scanRules(CSS_SRC);

/* --------------------------- 类名 ↔ 选择器匹配 --------------------------- */
const unescape = (s) => s.replace(/\\(.)/g, '$1');

function classesIn(prelude) {
  const out = new Set();
  for (const m of prelude.matchAll(/\.((?:\\.|[^\s,>+~:[.#()])+)/g)) out.add(unescape(m[1]));
  return out;
}

/** 选出用得到的规则 */
function pickRules(usedClasses) {
  const picked = [];
  for (const r of RULES) {
    if (r.keyframes) continue;
    const p = r.prelude.replace(/\s+/g, '');
    const isRoot = /^(:root|:host|html)(,|$|:)/.test(p) || p === ':root,:host';
    const isDark = p === '.dark' || p === '.dark,:root' || p === ':root,.dark';
    // 预置重置 + Tailwind 的 --tw-* 默认值（translate/scale 之类全靠它）
    const isReset = p.startsWith('*');
    // 部件高亮环由脚本在运行时加 class，静态白名单里没有，得强制带上
    const isRing = p.includes('ntui-ring');
    if (isRoot || isDark || isReset || isRing) {
      picked.push(r);
      continue;
    }
    const cls = classesIn(r.prelude);
    for (const c of cls) {
      if (usedClasses.has(c)) {
        picked.push(r);
        break;
      }
    }
  }
  // 动效：收集 body 里用到的 keyframes 名
  const used = picked.map((r) => r.body).join(';');
  const kf = RULES.filter((r) => r.keyframes && new RegExp(`\\b${r.prelude.split(/\s+/).pop()}\\b`).test(used));
  return [...kf, ...picked];
}

/* --------------------------- 砍掉用不到的变量 --------------------------- */
function declarations(body) {
  return body
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      return { name: d.slice(0, i).trim(), value: d.slice(i + 1).trim(), raw: d };
    });
}

function trimVars(rules) {
  const isVarRule = (r) => /^(:root|:host|html|html,|\.dark$)/.test(r.prelude.replace(/\s+/g, ''));
  const varsOf = (s) => new Set([...s.matchAll(/var\((--[-\w]+)/g)].map((m) => m[1]));
  const need = new Set();
  for (const r of rules) if (!isVarRule(r) && !r.keyframes) for (const v of varsOf(r.body)) need.add(v);
  // 传递闭包：被保留的变量值里再引用的变量
  let grew = true;
  while (grew) {
    grew = false;
    for (const r of rules) {
      if (!isVarRule(r)) continue;
      for (const d of declarations(r.body)) {
        if (!d.name.startsWith('--') || !need.has(d.name)) continue;
        for (const v of varsOf(d.value)) {
          if (!need.has(v)) {
            need.add(v);
            grew = true;
          }
        }
      }
    }
  }
  return rules.map((r) => {
    if (!isVarRule(r)) return r;
    const keep = declarations(r.body).filter((d) => d.name.startsWith('--') && need.has(d.name));
    return { ...r, body: keep.map((d) => d.raw).join(';') };
  });
}

/* ------------------------------- 作用域化 ------------------------------- */
// 选择器里的逗号只有「顶层」才是列表分隔符：
// .shadow-[0_6px_...rgba(15\,23\,42\,0.35)\,0_1px_...] 里的逗号属于类名本身，
// 拆错就会生成非法选择器，浏览器整条丢弃（阴影、过渡就是这么丢的）。
function splitSelector(sel) {
  const out = [];
  let buf = '';
  let paren = 0;
  let bracket = 0;
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (c === '\\') {
      buf += c + (sel[i + 1] || '');
      i++;
      continue;
    }
    if (c === '[') bracket++;
    else if (c === ']') bracket--;
    else if (c === '(') paren++;
    else if (c === ')') paren--;
    if (c === ',' && paren === 0 && bracket === 0) {
      out.push(buf);
      buf = '';
      continue;
    }
    buf += c;
  }
  out.push(buf);
  return out;
}

function scopeSelector(sel) {
  return splitSelector(sel)
    .map((raw) => {
      const s = raw.trim();
      if (!s) return '';
      const plain = s.replace(/\s+/g, '');
      if (plain === ':root' || plain === ':host' || plain === 'html') return '.ntui-up';
      if (plain === '.dark') return '.dark .ntui-up';
      if (plain === '*') return '.ntui-up *';
      if (plain === '::backdrop') return '.ntui-up ::backdrop';
      if (plain === ':after' || plain === '::after' || plain === ':before' || plain === '::before')
        return `.ntui-up ${s}`;
      if (/^html\b/.test(s)) return s.replace(/^html/, '.ntui-up');
      if (/^:root\b|^:host\b/.test(s)) return s.replace(/^:root|^:host/, '.ntui-up');
      if (plain === '.dark') return `.dark ${s}`;
      return `.ntui-up ${s}`;
    })
    .filter(Boolean)
    .join(',');
}

/** 去掉自引用的自定义属性（--font-sans:var(--font-sans) 会成环） */
function cleanBody(body) {
  return body
    .replace(/(--[-\w]+)\s*:\s*var\(\1\)\s*;?/g, '')
    .replace(/;;+/g, ';')
    .trim();
}

function emit(rules) {
  const chunks = [];
  for (const r of rules) {
    if (r.keyframes) {
      chunks.push(`${r.prelude}{${r.body}}`);
      continue;
    }
    const body = cleanBody(r.body);
    if (!body) continue;
    const sel = scopeSelector(r.prelude);
    if (!sel) continue;
    let rule = `${sel}{${body}}`;
    // Tailwind 用一段 @supports 探测来放 --tw-* 初始值；Chrome 不满足条件时整块失效，
    // 那 translate/scale 就全废了，所以这段条件直接丢掉
    const ctxs = r.ctx.filter((c) => !c.includes('webkit-hyphens'));
    for (const ctx of [...ctxs].reverse()) rule = `${ctx}{${rule}}`;
    chunks.push(rule);
  }
  return chunks.join('\n');
}

/* -------------------------------- 主流程 -------------------------------- */
const allCssFiles = fs.readdirSync(CACHE).filter((f) => !f.startsWith('__css__'));
const targets = all
  ? allCssFiles.map((f) => {
      const [plat, name] = f.replace(/\.html$/, '').split('__');
      return `${plat}/${name}`;
    })
  : slugs;

// 增量：先读回已生成的条目，这次只覆盖/新增 targets
const existing = (() => {
  if (!fs.existsSync(OUT_JS)) return {};
  const raw = fs.readFileSync(OUT_JS, 'utf8');
  const i = raw.indexOf('|| {}, ');
  if (i < 0) return {};
  return JSON.parse(raw.slice(i + 7, raw.lastIndexOf('}') + 1));
})();

const map = { ...existing };
let partCount = 0;
for (const slug of targets) {
  const file = cachePath(slug);
  if (!fs.existsSync(file)) throw new Error(`${slug}: 缓存不存在 ${file}`);
  const raw = extractMat(fs.readFileSync(file, 'utf8'), slug);
  const clean = sanitize(raw);
  const { html, parts } = wireParts(clean);
  partCount += parts;
  map[slug] = html;
}

// CSS 按「全部已移植条目」重算，多次添加不会把上一批的样式冲掉
const used = new Set();
for (const html of Object.values(map)) {
  for (const m of html.matchAll(/class="([^"]*)"/g)) {
    for (const c of m[1].split(/\s+/)) if (c) used.add(c);
  }
}
// 交互被点开后才出现的状态类：静态快照里没有，得手动加进白名单
const STATE_CLASSES = ['opacity-0', 'mr-0', 'w-0', 'rotate-180'];
for (const c of STATE_CLASSES) used.add(c);

const css = emit(trimVars(pickRules(used)));

// 部件覆盖守卫：徽章上写了 Part N，就必须有元素挂上 data-part="N"，
// 否则悬停解剖条目什么都亮不起来（web/card 的 Part 1 就曾这样漏掉）
const uncovered = [];
// 只验这次真正重跑的 demo：其它条目是上次生成的，属性不会重算
for (const [slug, html] of Object.entries(map).filter(([slug]) => all || targets.includes(slug))) {
  const badges = new Set([...html.matchAll(/aria-label="Part (\d+):/g)].map((m) => m[1]));
  const targets = new Set(
    [...html.matchAll(/data-part="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/).filter(Boolean))
  );
  const lost = [...badges].filter((b) => !targets.has(b));
  if (lost.length) uncovered.push(`${slug}(Part ${lost.join(',')})`);
}

// 撞名守卫：站内 CSS 的「单类选择器」会漏进快照里，把上游工具类改坏
// （`.grid` 曾把 28px 图标圆切成 3 个 0px 列，图标整体左移 7px）
const siteOwned = new Set(
  [...fs.readFileSync(SITE_CSS, 'utf8').matchAll(/(?:^|[},])\s*\.([A-Za-z][-\w]*)\s*\{/g)].map((m) => m[1])
);
const clashes = [...used].filter((c) => siteOwned.has(c));

const js = `/* 自动生成，别手改 —— node tools/port-demo.mjs ${all ? '--all' : targets.join(' ')} */
window.NTUI_UP = Object.assign(window.NTUI_UP || {}, ${JSON.stringify(map, null, 0)});
`;
// 自检：上游 CSS 里有的类名，产物理必须也有；没有就是选择器被切坏了。
// （上游本来就没定义的类名——比如靠内联样式或别的 chunk 的——不算）
const sourceClasses = new Set();
for (const r of RULES) for (const c of classesIn(r.prelude)) sourceClasses.add(c);
const emitted = new Set();
for (const m of css.matchAll(/\.((?:\\.|[^\s,>+~:[.#(){}])+)/g)) emitted.add(unescape(m[1]));
const missing = [...used].filter((c) => sourceClasses.has(c) && !emitted.has(c));

// 第二道完整性检查：快照 HTML 里用到的类，产物 CSS 里是否真有规则。
// 这类漏网的典型原因是「源码 CSS 里压根没这个类」，上面的检查看不见。
const NO_CSS = /^lucide/;
const ALLOW_NO_CSS = new Set([
  ...STATE_CLASSES,
  'ntui-otp-caret',
  'demo-trigger',
  'ntui-tour-ring',
  'ntui-ta-shine',
  'bg-[radial-gradient(circle_at_25%_30%,#f0a]', // 上游自己写了半截，没有规则、也不影响画面
]);
const noStyle = [...used].filter((c) => !NO_CSS.test(c) && !ALLOW_NO_CSS.has(c) && !emitted.has(c));

if (!args.includes('--dry')) {
  fs.writeFileSync(OUT_JS, js);
  fs.writeFileSync(
    OUT_CSS,
    `/* 自动生成，别手改 —— node tools/port-demo.mjs\n   上游 ${cssFile} 里被这批 demo 用到的规则，选择器已作用域到 .ntui-up */\n${css}\n`
  );
}

console.log(
  `ported ${targets.length}/${Object.keys(map).length} demo(s) · parts ${partCount} · classes ${used.size} · css ${(
    css.length / 1024
  ).toFixed(1)}KB${args.includes('--dry') ? ' (dry)' : ' → assets/upstream-demo.css, assets/upstream-demos.js'}`
);
if (clashes.length) {
  console.warn(`⚠ 与站内 CSS 撞名（会把上游工具类改坏，请重命名站内类）: ${clashes.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('✓ 未与站内 CSS 撞名');
}
if (missing.length) {
  console.warn(`⚠ ${missing.length} 个类名没拿到样式（多半是选择器被拆坏）: ${missing.slice(0, 8).join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`✓ 类名全部命中产物 CSS`);
}
if (uncovered.length) {
  // 上游本身没标环的目标（它们的解剖悬停也不高亮），只提示不报错
  console.log(`· ${uncovered.length} 条 demo 有徽章但上游没标高亮目标（悬停不亮，与原站一致）`);
} else {
  console.log('✓ 每个部件徽章都有高亮目标');
}
if (noStyle.length) {
  console.warn(`⚠ ${noStyle.length} 个快照类名在产物 CSS 里没有规则: ${noStyle.slice(0, 8).join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('✓ 快照类名都有样式');
}
