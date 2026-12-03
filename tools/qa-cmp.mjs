// 一次性校验脚本：截 comparison-slider demo 的局部图（默认 / 悬停解剖条目 / 深色）
// node tools/qa-cmp.mjs
import fs from 'node:fs';

const BASE = 'http://127.0.0.1:8811';
const URL = `${BASE}/#/web/comparison-slider`;

const targets = await (await fetch('http://127.0.0.1:7746/json/new?about:blank', { method: 'PUT' })).json();
const ws = new WebSocket(targets.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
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
await send('Emulation.setDeviceMetricsOverride', {
  width: 1291,
  height: 894,
  deviceScaleFactor: 2,
  mobile: false,
  screenWidth: 1291,
  screenHeight: 894,
});
await send('Page.navigate', { url: URL });
await new Promise((r) => setTimeout(r, 2200));

const evalv = async (expression) => {
  const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  return result.value;
};

const shot = async (name, sel, pad = 26) => {
  const box = await evalv(`(() => {
    const el = document.querySelector(${JSON.stringify(sel)});
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return JSON.stringify({x: r.x, y: r.y, width: r.width, height: r.height});
  })()`);
  if (!box) return console.log('missing', sel);
  const b = JSON.parse(box);
  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: b.x - pad, y: b.y - pad, width: b.width + pad * 2, height: b.height + pad * 2, scale: 2 },
  });
  fs.writeFileSync(`share-xhs/raw/${name}.png`, Buffer.from(data, 'base64'));
  console.log('wrote', name, b);
};

await evalv(`document.documentElement.classList.remove('dark'); localStorage.clear()`);
await new Promise((r) => setTimeout(r, 200));
await shot('cmp-default', '.demo-panel', 18);
await evalv(`document.documentElement.classList.add('dark')`);
await new Promise((r) => setTimeout(r, 250));
await shot('cmp-default-dark', '.demo-panel', 18);
await evalv(`document.documentElement.classList.remove('dark')`);
await new Promise((r) => setTimeout(r, 250));

// 悬停解剖第 1 条（分割线）
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 900, y: 500 });
const li1 = await evalv(`(() => { const l = document.querySelector('#anatomy li[data-idx="1"]'); const r = l.getBoundingClientRect(); return JSON.stringify({x: r.x + r.width/2, y: r.y + r.height/2}); })()`);
const li1p = JSON.parse(li1);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: li1p.x, y: li1p.y });
await new Promise((r) => setTimeout(r, 400));
await shot('cmp-hover1', '.demo-panel', 18);
await shot('cmp-hover1-list', '.anatomy', 6);

// 悬停解剖第 2 条（旋钮）
const li2 = JSON.parse(await evalv(`(() => { const l = document.querySelector('#anatomy li[data-idx="2"]'); const r = l.getBoundingClientRect(); return JSON.stringify({x: r.x + r.width/2, y: r.y + r.height/2}); })()`));
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: li2.x, y: li2.y });
await new Promise((r) => setTimeout(r, 400));
await shot('cmp-hover2', '.demo-panel', 18);

// 键盘：聚焦旋钮后按 End
await evalv(`document.querySelector('[data-handle]').focus()`);
await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'End', code: 'End', windowsVirtualKeyCode: 35 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'End', code: 'End', windowsVirtualKeyCode: 35 });
await new Promise((r) => setTimeout(r, 300));
console.log('after End:', await evalv(`document.querySelector('[data-handle]').getAttribute('aria-valuenow')`));
await shot('cmp-end', '.demo-panel', 18);

// 点击左侧 20% 处
const cb = JSON.parse(await evalv(`(() => { const r = document.querySelector('.cmp').getBoundingClientRect(); return JSON.stringify({x: r.x, y: r.y, w: r.width, h: r.height}); })()`));
const tx = cb.x + cb.w * 0.2;
const ty = cb.y + cb.h * 0.5;
for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
  await send('Input.dispatchMouseEvent', { type, x: tx, y: ty, button: 'left', clickCount: 1 });
}
await new Promise((r) => setTimeout(r, 300));
console.log('after click 20%:', await evalv(`document.querySelector('[data-handle]').getAttribute('aria-valuenow')`), await evalv(`document.querySelector('.cmp-clip').style.clipPath`));
await shot('cmp-click', '.demo-panel', 18);

// 深色
await evalv(`document.documentElement.classList.add('dark')`);
await new Promise((r) => setTimeout(r, 300));
await shot('cmp-dark', '.demo-panel', 18);

ws.close();
process.exit(0);
