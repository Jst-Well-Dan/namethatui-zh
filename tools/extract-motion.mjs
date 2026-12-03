#!/usr/bin/env node
/**
 * 从上游抽取「动效真值」，生成 assets/motion.css 与 data/motion.json。
 *
 * 抽两类东西：
 *   1. 命名 keyframes（marquee-scroll / ntui-typing / caret-blink / shimmer-sweep /
 *      dock-bounce / ntui-ping），连同使用它们的 animation 简写（时长、缓动）。
 *   2. 页内联的时序曲线（spring 的 linear() 弹簧、easing 的三条贝塞尔、时长）。
 *
 * 上游的动效是纯 CSS，数值都在样式表和内联 style 里，所以能原样抽出来。
 *
 * 用法：
 *   node tools/extract-motion.mjs              # 走 .cache，缺的才抓
 *   node tools/extract-motion.mjs --refresh    # 重新抓样式表和页面
 *
 * 产出：
 *   data/motion.json   机器可读（含来源 URL）
 *   assets/motion.css  供 index.html 直接引用，别手改
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, ORIGIN, fetchText } from './lib/upstream.mjs';

const args = process.argv.slice(2);
const REFRESH = args.includes('--refresh');

const CACHE = path.join(ROOT, '.cache', 'upstream');
const OUT_JSON = path.join(ROOT, 'data', 'motion.json');
const OUT_CSS = path.join(ROOT, 'assets', 'motion.css');

/** 只收这几个命名 keyframes：它们出现在词条 demo 里 */
const WANTED = [
  'marquee-scroll',
  'ntui-typing',
  'caret-blink',
  'shimmer-sweep',
  'dock-bounce',
  'ntui-ping',
  'ntuiTaShine',
  'ntuiTaBlink',
];
/** 需要从详情页内联 style 里取曲线的词条 */
const CURVE_PAGES = ['web/spring', 'web/easing'];
/** demo 自己带 <style> 的页面：命名 keyframes 藏在那里 */
const INLINE_STYLE_PAGES = ['web/text-animations'];

const cacheFile = (name) => path.join(CACHE, name + '.html');

async function cachedFetch(url, file) {
  if (!REFRESH && fs.existsSync(file)) {
    const s = fs.readFileSync(file, 'utf8');
    if (s.length > 1000) return s;
  }
  const s = await fetchText(url);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, s, 'utf8');
  return s;
}

/* ----------------------------- keyframes 抽取 ----------------------------- */

/** 取一个 @keyframes 块（含嵌套大括号） */
function keyframeBlock(css, name) {
  const i = css.indexOf(`@keyframes ${name}`);
  if (i < 0) return null;
  let depth = 0;
  let j = css.indexOf('{', i);
  if (j < 0) return null;
  for (; j < css.length; j++) {
    if (css[j] === '{') depth++;
    else if (css[j] === '}') {
      depth--;
      if (depth === 0) return css.slice(i, j + 1);
    }
  }
  return null;
}

/** 找 .animate-xxx / .ntui-xxx 这类使用者的 animation 简写 */
function animationUsers(css, name) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    const body = m[2];
    if (!body.includes(name) || !/animation\s*:/.test(body)) continue;
    const shorthand = (body.match(new RegExp(`animation\\s*:\\s*([^;]*)${name}[^;]*`)) || [])[1];
    const decl = (body.match(new RegExp(`animation\\s*:\\s*[^;]*${name}[^;]*`)) || [])[0];
    if (!decl) continue;
    out.push({ selector: m[1].trim().slice(-90), declaration: decl.trim() });
  }
  return out;
}

/* -------------------------------- 曲线抽取 -------------------------------- */

const CURVE_RE = /(linear\([^)"]+\)|cubic-bezier\([^)"]+\))/g;
const DUR_RE = /transition-duration:(\d+)ms/g;
const TW_DUR_RE = /duration-\[(\d+)ms\]/g;
/** 只认数值型曲线，避免把正文里的 cubic-bezier(x1,y1,x2,y2) 当成真值 */
const isNumericCurve = (c) =>
  /^cubic-bezier\(\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*\)$/.test(c) ||
  /^linear\(\s*-?\d*\.?\d+(\s*,\s*-?\d*\.?\d+)+\s*\)$/.test(c);

function curvesOf(html) {
  const curves = [...new Set([...html.matchAll(CURVE_RE)].map((m) => m[1].replace(/\s+/g, '')))].filter(isNumericCurve);
  const durations = [...new Set([...html.matchAll(DUR_RE)].map((m) => +m[1]))];
  const tw = [...html.matchAll(TW_DUR_RE)].map((m) => +m[1]);
  // tailwind 的 duration-[Nms] 统计众数，避开样式表里的噪声
  const tally = tw.reduce((acc, n) => ((acc[n] = (acc[n] || 0) + 1), acc), {});
  const mode = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
  if (mode) durations.push(+mode[0]);
  return { curves, durations };
}

/* ---------------------------------- 主流程 ---------------------------------- */

async function main() {
  // 1. 样式表地址从任意一个详情页里读，避免写死构建哈希
  const probe = await cachedFetch(`${ORIGIN}/web/spring`, cacheFile('web__spring'));
  const cssHrefs = [...new Set([...probe.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map((m) => m[1]))];
  if (!cssHrefs.length) throw new Error('没在详情页里找到 stylesheet 链接');

  let css = '';
  const cssSources = [];
  for (const href of cssHrefs) {
    const name = path.basename(href).replace(/\.css$/, '');
    css += '\n' + (await cachedFetch(ORIGIN + href, cacheFile('__css__' + name)));
    cssSources.push(ORIGIN + href);
  }

  // 2. 命名 keyframes + 使用者
  const keyframes = {};
  for (const name of WANTED) {
    const block = keyframeBlock(css, name);
    if (!block) {
      console.warn(`  ! 没找到 @keyframes ${name}`);
      continue;
    }
    keyframes[name] = { block: block.replace(/\s+/g, ' ').replace(/\{/g, ' { ').replace(/\}/g, ' } ').replace(/\s+/g, ' ').trim(), users: animationUsers(css, name) };
  }

  // 3. 详情页内联曲线
  const inline = {};
  for (const slug of CURVE_PAGES) {
    const html = await cachedFetch(`${ORIGIN}/${slug}`, cacheFile(slug.replace('/', '__')));
    inline[slug] = curvesOf(html);
  }

  // 3b. 详情页自己带的 <style> 块（demo 内部的命名 keyframes）
  let inlineCss = '';
  for (const slug of INLINE_STYLE_PAGES) {
    const html = await cachedFetch(`${ORIGIN}/${slug}`, cacheFile(slug.replace('/', '__')));
    for (const m of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) inlineCss += '\n' + m[1];
  }
  if (inlineCss) {
    for (const name of WANTED) {
      if (keyframes[name]) continue;
      const block = keyframeBlock(inlineCss, name);
      if (block) {
        keyframes[name] = {
          block: block.replace(/\s+/g, ' ').replace(/\{/g, ' { ').replace(/\}/g, ' } ').replace(/\s+/g, ' ').trim(),
          users: animationUsers(inlineCss, name),
          source: 'inline-style',
        };
      }
    }
  }

  const spring = inline['web/spring'] || { curves: [], durations: [] };
  const easing = inline['web/easing'] || { curves: [], durations: [] };
  const springCurve = spring.curves.find((c) => c.startsWith('linear(')) || '';
  const easeOutCurve = spring.curves.find((c) => c.startsWith('cubic-bezier')) || '';
  const easingCurves = easing.curves;

  // durations 里 spring 页同时有 900（ease-out 对照）和 1300（弹簧）
  const springDur = Math.max(...spring.durations, 0);
  const easeOutDur = Math.min(...spring.durations.filter(Boolean), springDur) || 900;
  const easingDur = Math.max(...easing.durations, 0);

  // marquee 的 keyframe 用了 var(--marquee-end)，上游由 JS 在运行时写入；
  // 内容精确复制一份时的等价写法是 -50%（原站自己的 prompt 也是这么写的）
  const usesMarqueeEnd = Object.values(keyframes).some((k) => k.block.includes('var(--marquee-end)'));

  const payload = {
    generatedAt: new Date().toISOString(),
    sources: { stylesheets: cssSources, pages: CURVE_PAGES.map((s) => `${ORIGIN}/${s}`) },
    keyframes,
    curves: {
      spring: { value: springCurve, durationMs: springDur },
      easeOut: { value: easeOutCurve, durationMs: easeOutDur },
      easing: { values: easingCurves, durationMs: easingDur },
    },
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  /* ------------------------------- 生成 CSS ------------------------------- */

  const dur = (name) => {
    const users = keyframes[name]?.users || [];
    const m = users.map((u) => u.declaration.match(/([\d.]+m?s)\b/)).find(Boolean);
    return m ? m[1] : '';
  };
  const ease = (name) => {
    const users = keyframes[name]?.users || [];
    const decl = users.map((u) => u.declaration).find(Boolean) || '';
    const m =
      decl.match(/cubic-bezier\([^)]*\)/) || decl.match(/steps\([^)]*\)/) || decl.match(/\b(linear|ease-in-out|ease-out|ease-in|ease)\b/);
    return m ? m[1] || m[0] : '';
  };

  const vars = {
    '--motion-spring-curve': springCurve,
    '--motion-spring-duration': `${springDur}ms`,
    '--motion-ease-out-curve': easeOutCurve,
    '--motion-ease-out-duration': `${easeOutDur}ms`,
    '--motion-easing-duration': `${easingDur}ms`,
    ...(usesMarqueeEnd ? { '--marquee-end': '-50%' } : {}),
    ...Object.fromEntries(WANTED.filter((n) => keyframes[n]).map((n) => [`--motion-${n}-duration`, dur(n)])),
    ...Object.fromEntries(WANTED.filter((n) => keyframes[n] && ease(n)).map((n) => [`--motion-${n}-ease`, ease(n)])),
  };

  const L = [];
  L.push('/* 自动生成：node tools/extract-motion.mjs —— 别手改，改上游再跑一次 */');
  L.push(`/* 来源：${cssSources.map((s) => s.replace(ORIGIN, '')).join(' , ')} */`);
  L.push(`/* 生成时间：${payload.generatedAt} */`);
  L.push('');
  L.push(':root {');
  for (const [k, v] of Object.entries(vars)) if (v) L.push(`  ${k}: ${v};`);
  L.push('}');
  L.push('');
  L.push('/* 上游的命名 keyframes，原样搬过来：曲线就是这些 demo 的内容 */');
  for (const name of WANTED) {
    const kf = keyframes[name];
    if (!kf) continue;
    L.push(`@keyframes ${name} ${kf.block.slice(kf.block.indexOf('{'))}`);
  }
  L.push('');
  fs.writeFileSync(OUT_CSS, L.join('\n'), 'utf8');

  /* --------------------------------- 摘要 --------------------------------- */

  console.log(`keyframes: ${Object.keys(keyframes).join(', ')}`);
  console.log(`spring : ${springCurve ? springCurve.slice(0, 56) + '…' : '(缺失)'} @ ${springDur}ms`);
  console.log(`ease-out: ${easeOutCurve || '(缺失)'} @ ${easeOutDur}ms`);
  console.log(`easing : ${easingCurves.join(' , ')} @ ${easingDur}ms`);
  console.log(`\n已写入 ${path.relative(ROOT, OUT_JSON)}（${(fs.statSync(OUT_JSON).size / 1024).toFixed(1)} KB）`);
  console.log(`已写入 ${path.relative(ROOT, OUT_CSS)}（${(fs.statSync(OUT_CSS).size / 1024).toFixed(1)} KB）`);
}

main().catch((e) => {
  console.error('抽取失败：', e);
  process.exit(1);
});
