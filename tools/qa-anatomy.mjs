// 解剖高亮覆盖率体检：每个词条的每一条「解剖」，悬停后都必须点亮 demo 里至少一个元素。
// 用法：先 `python -m http.server 8811`，再 `node tools/qa-anatomy.mjs`
// 依赖本机 Chrome 的 CDP（默认 127.0.0.1:7746，可用 CDP_PORT 覆盖）。
const PORT = process.env.CDP_PORT || 7746;
const BASE = process.env.BASE || 'http://127.0.0.1:8811';

const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const errs = [];
const send = (m, p = {}) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method: m, params: p }));
  });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push('console.error');
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  }
};
await new Promise((r) => (ws.onopen = r));
await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Emulation.setDeviceMetricsOverride', {
  width: 1291,
  height: 894,
  deviceScaleFactor: 1,
  mobile: false,
  screenWidth: 1291,
  screenHeight: 894,
});
await send('Page.navigate', { url: `${BASE}/?v=${Date.now()}` });
await new Promise((r) => setTimeout(r, 2200));

const v = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.value;
const slugs = JSON.parse(
  await v(`JSON.stringify(window.NTUI_TERMS.filter((t) => t.parts && t.parts.length).map((t) => t.slug))`)
);

const bad = [];
for (const slug of slugs) {
  await v(`location.hash = '#/${slug}'`);
  await new Promise((r) => setTimeout(r, 90));
  const n = await v(`(document.querySelectorAll('#anatomy li') || []).length`);
  if (!n) {
    bad.push([slug, 'no-anatomy']);
    continue;
  }
  for (let i = 1; i <= n; i++) {
    const lit = await v(`(() => {
      const li = document.querySelector('#anatomy li[data-idx="${i}"]');
      if (!li) return -1;
      li.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      const c = document.querySelectorAll('.part-ring-on').length;
      li.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
      return c;
    })()`);
    if (!lit || lit < 1) bad.push([slug, i, lit]);
  }
}

console.log(`checked ${slugs.length} terms · problems ${bad.length}`);
if (bad.length) for (const b of bad) console.log('  ', b.join('  '));
if (errs.length) console.log('console errors:', JSON.stringify(errs.slice(0, 5)));
ws.close();
process.exit(bad.length || errs.length ? 1 : 0);
