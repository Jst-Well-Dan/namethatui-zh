// 结构体检：所有 demo 模板渲染出来的 HTML 标签必须自平衡（防止批量改标记时把嵌套写坏）。
// 用法：python -m http.server 8811 后 node tools/qa-dom-balance.mjs
// 依赖本机 Chrome CDP（CDP_PORT，默认 127.0.0.1:7746）。
const PORT = process.env.CDP_PORT || 7746;
const BASE = process.env.BASE || 'http://127.0.0.1:8811';

const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (m, p = {}) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method: m, params: p }));
  });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  }
};
await new Promise((r) => (ws.onopen = r));
await send('Page.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Page.navigate', { url: `${BASE}/?v=${Date.now()}` });
await new Promise((r) => setTimeout(r, 2000));

const v = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.value;

// 在页面里跑一个严格栈式解析：标签必须成对，属性里的尖括号不管（demo 里没有）
const report = await v(`(() => {
  const VOID = new Set(['br','hr','img','input','source','use','path','circle','rect','line','polyline','polygon','stop','meta','link','col','area','base','wbr']);
  const problems = [];
  for (const term of window.NTUI_TERMS) {
    const key = term.slug.split('/')[1];
    if (!term.parts || !term.parts.length) continue;
    let html = '';
    try { html = window.NTUI_DEMOS.render(term); } catch (e) { problems.push([term.slug, 'render-throw', String(e)]); continue; }
    const stack = [];
    const re = /<(\\/?)([a-zA-Z][\\w:-]*)([^>]*?)(\\/?)>/g;
    let m, err = null;
    while ((m = re.exec(html))) {
      const closing = m[1] === '/', tag = m[2].toLowerCase(), selfClose = m[4] === '/';
      if (VOID.has(tag) || selfClose) continue;
      if (!closing) stack.push(tag);
      else {
        if (!stack.length) { err = '多余的 </' + tag + '>'; break; }
        if (stack[stack.length - 1] !== tag) { err = '闭合不匹配：期望 </' + stack[stack.length - 1] + '>，实际 </' + tag + '>'; break; }
        stack.pop();
      }
    }
    if (!err && stack.length) err = '未闭合：<' + stack.join('> <') + '>';
    if (err) problems.push([term.slug, err]);
  }
  return JSON.stringify(problems);
})()`);

const problems = JSON.parse(report);
console.log(`checked · problems ${problems.length}`);
for (const p of problems) console.log('  ', p.join('  '));
ws.close();
process.exit(problems.length ? 1 : 0);
