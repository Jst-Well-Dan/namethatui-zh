#!/usr/bin/env node
/**
 * 上游自动同步：检测到新词条 → 调 LLM 写中文条目 → 写入 content/ → 重新生成 data/ → 提交快照。
 *
 * 用法：
 *   node tools/upstream-sync.mjs                 # 检测 + 翻译 + 落盘 + build
 *   node tools/upstream-sync.mjs --dry           # 只翻译，打印结果，不写文件
 *   node tools/upstream-sync.mjs --only web/foo  # 只处理某一条
 *   node tools/upstream-sync.mjs --max 8         # 每次最多处理几条（默认 6）
 *   node tools/upstream-sync.mjs --report r.md   # 输出报告
 *
 * 退出码：0 = 无变化或全部成功；2 = 有需要人工处理的部分；3 = 抓取失败
 *
 * 需要的环境变量：
 *   LLM_API_KEY   必填（没有则退化成只检测、出报告）
 *   LLM_BASE_URL  默认 https://api.deepseek.com/v1（任何 OpenAI 兼容端点都行）
 *   LLM_MODEL     默认 deepseek-chat
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, collect, fetchTermRefs, writeSnapshot, mdReport } from './lib/upstream.mjs';
import { chatJSON, llmConfig } from './lib/llm.mjs';

const args = process.argv.slice(2);
const has = (n) => args.includes(n);
const opt = (n, d = '') => {
  const i = args.indexOf(n);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};

const CONTENT_DIR = path.join(ROOT, 'content');
const AUTO_FILE = path.join(CONTENT_DIR, 'chunk-auto.json');
const REF_FILE = path.join(CONTENT_DIR, '_ref.json');
const KINDS = ['panel', 'window', 'menu', 'layout', 'motion', 'text', 'table', 'chart', 'pointer'];
const BANNED = ['折叠的祖先', '附窗', '标签片', '严重度', '手风琴折叠'];
const CJK = /[\u4e00-\u9fa5]/;

const readJSON = (f, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return fallback;
  }
};

function localSlugs() {
  const set = new Set();
  const refs = readJSON(REF_FILE, []);
  refs.forEach((r) => set.add(r.slug));
  for (const f of fs.readdirSync(CONTENT_DIR).filter((x) => /^chunk-.*\.json$/.test(x))) {
    readJSON(path.join(CONTENT_DIR, f), []).forEach((e) => set.add(e.slug));
  }
  return set;
}

function localTerms() {
  const out = [];
  for (const f of fs.readdirSync(path.join(ROOT, 'data')).filter((x) => x.startsWith('terms-'))) {
    const src = fs.readFileSync(path.join(ROOT, 'data', f), 'utf8');
    const body = src.slice(src.indexOf('.concat(') + 8, src.lastIndexOf(');'));
    try {
      out.push(...JSON.parse(body));
    } catch {}
  }
  return out;
}

/** 术语表：已有词条名 + 同平台部件名，保证新条目不跑偏 */
function glossary(platform) {
  const terms = localTerms();
  const lines = terms.map((t) => `${t.en} — ${t.zh}`);
  const parts = new Set();
  terms
    .filter((t) => t.platform === platform)
    .forEach((t) => t.parts.forEach((p) => parts.add(p.n)));
  return { terms: lines.join('\n'), parts: [...parts].slice(0, 120).join('\n') };
}

const EXAMPLE = `
输入（节选）：
{"slug":"web/toast","title":"Toast (Snackbar)","api":"role=\\"status\\"","aka":"snackbar, status toast","parts":[{"name":"Toast viewport","code":"Toaster"},{"name":"Status message","code":"role=\\"status\\""},{"name":"Toast action","code":"ToastAction"}]}
输出：
{"zh":"轻提示","aka":["操作提示","snackbar"],"tag":"操作完成后在角落一闪即逝、不打断你的小提示","def":"轻提示是操作后出现在屏幕角落的一条短消息，几秒后自动消失，用来确认保存、复制这类临时结果，不打断当前工作。它不占版面、也不要求确认，但鼠标悬停或键盘焦点进入时必须暂停倒计时。","phrases":["角落里那个一闪就没的小提示","点了保存之后自己消失的提示"],"parts":[{"zh":"提示视口","gloss":"所有轻提示堆叠出现的固定角落容器，不能挡住主要操作区。"},{"zh":"状态消息","gloss":"role=\\"status\\" 区域，让读屏在不打断朗读的情况下播报。"},{"zh":"提示内动作","gloss":"提示里的撤销按钮，悬停或聚焦时要暂停消失。"}],"prompt":"用 role=\\"status\\" 的 live region 在操作成功后播报轻提示，固定在同一个角落；非必要消息 4–5 秒后关闭，悬停或聚焦时暂停计时。","debug":"排查轻提示：重点看是否没有 live region 导致读屏不播报、计时器是否在 hover/focus 时没有暂停、多条是否重叠。现象是：","kind":"panel"}
`;

function systemPrompt(g) {
  return `你是「NameThatUI 中文版」的术语编辑，为中文设计师与前端工程师编写 UI 词条。输入是英文原站的一个 UI 控件资料，输出一条高质量中文词条。

硬性规则：
1. 中文名优先采用 Apple 中文 HIG 的官方译法（颜色池、级别指示器、菜单栏附加项、插入点、窗口附着面板）；Web 控件优先 Ant Design / Material 中文（折叠面板、标签页、表单项、文字提示、气泡卡片）。
2. 没有公认译法时中英并列，但 zh 字段不超过 28 字，例如「令牌栏（Token Field）」。
3. 禁止字面直译：Collapsed ancestors 是「折叠的中间层级」不是「折叠的祖先」；suppression checkbox 是「不再提示复选框」；sheet 是「窗口附着面板」不是「附窗」。
4. parts 只写中文名，不要自己加英文括号——英文原名由程序拼接。parts 必须与输入的 parts 一一对应、顺序一致。
5. 每条 gloss 要解释「它是什么、为什么存在」，不要复述英文原句。
6. prompt 是可直接执行的实现指令，保留关键 API/属性/标签名（用反引号或原文均可）；debug 以「排查…：重点看…。现象是：」结尾，列出 3–5 个典型翻车点。
7. 不要编造 API：api 与 code 名称由程序从原站抓取，你不必输出。
8. 只输出 JSON，不要任何解释文字、不要 markdown 代码块。

输出 JSON 结构：
{"zh":"中文名","aka":["别名",3到6个，可含英文],"tag":"卡片一句话，10–34字","def":"2–3句中文定义，40–380字","phrases":["用户会怎么描述它",2到5句],"parts":[{"zh":"部件中文名","gloss":"一句话注解"}],"prompt":"给AI的实现指令","debug":"排查指令","kind":"${KINDS.join('|')} 之一"}

参考：已有词条的英文→中文对照（务必沿用，保持全站一致）
${g.terms}

参考：同平台已有部件的叫法（保持措辞一致）
${g.parts}
${EXAMPLE}`;
}

function validate(o, ref) {
  const errs = [];
  if (!o || typeof o !== 'object') return ['输出不是对象'];
  const okStr = (v, min, max, label) => {
    if (typeof v !== 'string') return errs.push(`${label} 不是字符串`);
    const v2 = v.trim();
    if (v2.length < min || v2.length > max) errs.push(`${label} 长度应在 ${min}–${max}，实际 ${v2.length}`);
  };
  okStr(o.zh, 2, 28, 'zh');
  if (typeof o.zh === 'string' && !CJK.test(o.zh)) errs.push('zh 必须含中文');
  okStr(o.tag, 6, 40, 'tag');
  okStr(o.def, 40, 380, 'def');
  okStr(o.prompt, 20, 700, 'prompt');
  okStr(o.debug, 20, 700, 'debug');
  if (!Array.isArray(o.phrases) || o.phrases.length < 2 || o.phrases.length > 5) errs.push('phrases 需 2–5 条');
  else o.phrases.forEach((p, i) => typeof p === 'string' && p.trim().length >= 3 || errs.push(`phrases[${i}] 太短`));
  if (!Array.isArray(o.parts) || o.parts.length !== ref.parts.length) errs.push(`parts 必须有 ${ref.parts.length} 条`);
  else
    o.parts.forEach((p, i) => {
      if (!p || typeof p.zh !== 'string' || !p.zh.trim() || p.zh.length > 20) errs.push(`parts[${i}].zh 不合法`);
      if (!p || typeof p.gloss !== 'string' || p.gloss.trim().length < 6 || p.gloss.length > 180)
        errs.push(`parts[${i}].gloss 不合法`);
    });
  if (o.kind && !KINDS.includes(o.kind)) errs.push('kind 不在允许集合');
  const blob = JSON.stringify(o);
  for (const w of BANNED) if (blob.includes(w)) errs.push(`含禁用译法「${w}」`);
  return errs;
}

/** 英文原名里若自带括号，拼进「中文（English）」会很丑，换成中点 */
function prettyEn(name) {
  return String(name)
    .replace(/\s*[（(]\s*/g, ' · ')
    .replace(/\s*[）)]\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 模型有时会把英文原名写进部件中文名，去掉重复的尾括号 */
function cleanZhPart(zh) {
  return String(zh)
    .replace(/[（(][^（()）]*[A-Za-z][^（()）]*[）)]\s*$/, '')
    .trim();
}

function compose(o, ref, now) {
  const content = {
    slug: ref.slug,
    zh: o.zh.trim(),
    en: ref.title,
    aka: (Array.isArray(o.aka) ? o.aka : []).map((s) => String(s).trim()).filter(Boolean).slice(0, 6),
    tag: o.tag.trim(),
    def: o.def.trim(),
    phrases: o.phrases.map((s) => String(s).trim()).filter(Boolean),
    parts: ref.parts.map((p, i) => ({
      n: `${cleanZhPart(o.parts[i].zh) || o.parts[i].zh.trim()}（${prettyEn(p.name)}）`,
      g: o.parts[i].gloss.trim(),
    })),
    prompt: o.prompt.trim(),
    debug: o.debug.trim(),
    kind: KINDS.includes(o.kind) ? o.kind : ref.platform === 'macos' ? 'window' : 'panel',
    auto: true,
    addedAt: now,
  };
  const refEntry = {
    slug: ref.slug,
    platform: ref.platform,
    title: ref.title,
    api: ref.api,
    code: ref.code.map(({ k, v }) => ({ k, v })),
    anatomy: ref.parts.map((p) => ({ name: p.name, code: p.code })),
    related: ref.related,
  };
  return { content, refEntry };
}

async function translate(ref, g) {
  const input = {
    slug: ref.slug,
    platform: ref.platform,
    title: ref.title,
    aka: ref.aka,
    api: ref.api,
    summary: ref.summary,
    parts: ref.parts.map((p) => ({ name: p.name, code: p.code, gloss: p.gloss })),
    code: ref.code,
  };
  let feedback = '';
  for (let attempt = 1; attempt <= 2; attempt++) {
    const user = `请为下面这个词条写中文内容：\n${JSON.stringify(input, null, 2)}${
      feedback ? `\n\n上一次输出有以下问题，请修正：\n- ${feedback}` : ''
    }`;
    const out = await chatJSON({ system: systemPrompt(g), user });
    const errs = validate(out, ref);
    if (!errs.length) return { ok: true, out };
    feedback = errs.join('\n- ');
    if (attempt === 2) return { ok: false, errors: errs, out };
  }
}

function append(file, items) {
  const arr = readJSON(file, []);
  const seen = new Set(arr.map((x) => x.slug));
  for (const it of items) if (!seen.has(it.slug)) arr.push(it);
  fs.writeFileSync(file, JSON.stringify(arr, null, 2) + '\n', 'utf8');
}

function runBuild() {
  const candidates = process.platform === 'win32' ? ['python', 'py', 'python3'] : ['python3', 'python'];
  let lastErr;
  for (const bin of candidates) {
    try {
      const out = execFileSync(bin, ['build.py'], { cwd: ROOT, encoding: 'utf8' });
      console.log(out.trim());
      return true;
    } catch (e) {
      lastErr = e;
    }
  }
  console.error(`[sync] build.py 执行失败：${lastErr?.message || lastErr}`);
  return false;
}

async function main() {
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  let c;
  try {
    c = await collect();
  } catch (e) {
    console.error(`[upstream] 抓取失败：${e.message || e}`);
    process.exitCode = 3;
    return;
  }

  const known = localSlugs();
  const only = opt('--only');
  const max = Number(opt('--max', '6'));
  let todo = c.addedSlugs.filter((s) => !known.has(s));
  if (only) todo = [only];
  todo = todo.slice(0, max);

  console.log(`[sync] 上游 ${c.remote.terms.length} 条 · 本地 ${known.size} 条 · 待处理 ${todo.length} 条`);
  if (c.changedSlugs.length) console.log(`[sync] 上游修改了 ${c.changedSlugs.length} 条已有词条（中文不自动改，只复查 demo）`);

  // 给 CI 的 demo 审计用：上游改过的 + 本次新增的，逗号分隔
  if (!has('--dry')) {
    try {
      const dir = path.join(ROOT, '.cache');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'changed-slugs.txt'), [...c.changedSlugs, ...todo].join(','), 'utf8');
    } catch {}
  }

  if (!todo.length) {
    if (!has('--dry')) {
      writeSnapshot({ now, remote: c.remote, previous: c.snapshot, feedBySlug: c.feedBySlug });
      if (c.removed.length || c.newPages.length) {
        console.log(`[sync] 移除 ${c.removed.length} · 新页面 ${c.newPages.length}（仅记录，不改站点）`);
      }
      const out = opt('--report');
      if (out && (c.changedSlugs.length || c.removed.length || c.newPages.length || c.feedNew.length)) {
        fs.writeFileSync(
          out,
          mdReport({
            now,
            base: c.base,
            added: [],
            removed: c.removed,
            renamed: [],
            newPages: c.newPages,
            changed: c.changedSlugs,
            feedNew: c.feedNew,
            failed: [],
            remoteTotal: c.remote.terms.length,
            localTotal: localTotalSafe(),
          }),
          'utf8'
        );
      }
    }
    process.exitCode = 0;
    return;
  }

  if (!llmConfig().apiKey) {
    console.log('[sync] 检测到上游新增，但未配置 LLM_API_KEY，无法自动翻译');
    console.log('[sync] 在仓库 Settings → Secrets 里加 LLM_API_KEY（可选 LLM_BASE_URL / LLM_MODEL）后重试');
    const refs = [];
    for (const slug of todo) refs.push(await fetchTermRefs(slug));
    const md = mdReport({
      now,
      base: c.base,
      added: refs,
      removed: c.removed,
      renamed: [],
      newPages: c.newPages,
      changed: c.changedSlugs,
      feedNew: c.feedNew,
      failed: refs.filter((r) => !r.ok),
      remoteTotal: c.remote.terms.length,
      localTotal: localTotalSafe(),
    });
    const out = opt('--report');
    if (out) fs.writeFileSync(out, md, 'utf8');
    process.exitCode = 4;
    return;
  }

  const addedContent = [];
  const addedRefs = [];
  const failures = [];

  for (const slug of todo) {
    const ref = await fetchTermRefs(slug);
    if (!ref.ok) {
      failures.push({ slug, error: ref.error });
      continue;
    }
    const g = glossary(ref.platform);
    try {
      const res = await translate(ref, g);
      if (!res.ok) {
        failures.push({ slug, error: res.errors.join('; ') });
        continue;
      }
      const { content, refEntry } = compose(res.out, ref, now);
      addedContent.push(content);
      addedRefs.push(refEntry);
      console.log(`[sync] ✓ ${slug} → ${content.zh}`);
    } catch (e) {
      failures.push({ slug, error: String(e.message || e) });
    }
  }

  if (addedContent.length && !has('--dry')) {
    append(REF_FILE, addedRefs);
    append(AUTO_FILE, addedContent);
    if (!runBuild()) {
      process.exitCode = 3;
      return;
    }
    writeSnapshot({ now, remote: c.remote, previous: c.snapshot, feedBySlug: c.feedBySlug });
  }

  if (has('--dry')) {
    console.log(JSON.stringify(addedContent, null, 2));
  }

  if (failures.length) {
    console.log(`[sync] 失败 ${failures.length} 条：${failures.map((f) => `${f.slug}(${f.error.slice(0, 60)})`).join(' · ')}`);
  }
  const reportOut = opt('--report');
  if (reportOut && !has('--dry')) {
    fs.writeFileSync(
      reportOut,
      mdReport({
        now,
        base: c.base,
        added: addedRefs,
        removed: c.removed,
        renamed: [],
        newPages: c.newPages,
        changed: c.changedSlugs,
        feedNew: c.feedNew,
        failed: failures,
        remoteTotal: c.remote.terms.length,
        localTotal: localTotalSafe(),
      }),
      'utf8'
    );
  }
  console.log(`[sync] 完成：新增 ${addedContent.length} 条，修改 ${c.changedSlugs.length} 条，失败 ${failures.length} 条`);
  process.exitCode = failures.length ? 2 : 0;
}

function localTotalSafe() {
  try {
    return localTerms().length;
  } catch {
    return 0;
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 3;
});
