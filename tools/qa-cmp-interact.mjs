// 交互回归：拖拽 / 点击跳位 / 键盘 / 徽章跳转 / 其它词条高亮不破版
const t = await (await fetch('http://127.0.0.1:7746/json/new?about:blank', { method: 'PUT' })).json();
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
await send('Emulation.setDeviceMetricsOverride', { width: 1291, height: 894, deviceScaleFactor: 1, mobile: false, screenWidth: 1291, screenHeight: 894 });
const v = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.value;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const goto = async (u) => {
  await send('Page.navigate', { url: u });
  await wait(1800);
};

const BASE = 'http://127.0.0.1:8811';
const results = {};

await goto(`${BASE}/#/web/comparison-slider`);
await v(`document.documentElement.classList.remove('dark')`);

// 1. 悬停解剖第 1 条
const li1 = JSON.parse(await v(`(() => { const r = document.querySelector('#anatomy li[data-idx="1"]').getBoundingClientRect(); return JSON.stringify({x:r.x+r.width/2,y:r.y+r.height/2}); })()`));
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: li1.x, y: li1.y });
await wait(350);
results.hover1 = JSON.parse(await v(`JSON.stringify({
  ringOn: document.querySelectorAll('.part-ring-on').length,
  ringColor: getComputedStyle(document.querySelector('.cmp-line')).outlineColor,
  badge: document.querySelector('[data-badge="1"]').dataset.lit,
  badgeBg: getComputedStyle(document.querySelector('[data-badge="1"]')).backgroundColor,
  liLit: document.querySelector('#anatomy li[data-idx="1"]').dataset.lit,
  numBg: getComputedStyle(document.querySelector('#anatomy li[data-idx="1"] .num')).backgroundColor
})`));

// 2. 真实拖拽：52% → ~78%
const box = JSON.parse(await v(`(() => { const r = document.querySelector('.cmp').getBoundingClientRect(); return JSON.stringify({x:r.x,y:r.y,w:r.width,h:r.height}); })()`));
const yMid = box.y + box.h / 2;
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x + box.w * 0.52, y: yMid });
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x + box.w * 0.52, y: yMid, button: 'left', clickCount: 1 });
for (const f of [0.58, 0.66, 0.72, 0.78]) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x + box.w * f, y: yMid, button: 'left' });
  await wait(40);
}
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x + box.w * 0.78, y: yMid, button: 'left', clickCount: 1 });
await wait(200);
results.drag = JSON.parse(await v(`JSON.stringify({now: document.querySelector('[data-handle]').getAttribute('aria-valuenow'), clip: document.querySelector('.cmp-clip').style.clipPath, left: document.querySelector('.cmp-divider').style.left})`));

// 3. 点击左侧 15%
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x + box.w * 0.15, y: yMid, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x + box.w * 0.15, y: yMid, button: 'left', clickCount: 1 });
await wait(200);
results.clickLeft = JSON.parse(await v(`JSON.stringify({now: document.querySelector('[data-handle]').getAttribute('aria-valuenow'), text: document.querySelector('[data-handle]').getAttribute('aria-valuetext')})`));

// 4. Tab 聚焦 + 方向键
await v(`document.querySelector('[data-handle]').focus()`);
for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight']) {
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: k, code: k, windowsVirtualKeyCode: 39 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: 39 });
}
await wait(150);
results.keys = await v(`document.querySelector('[data-handle]').getAttribute('aria-valuenow')`);
results.focusRing = await v(`getComputedStyle(document.querySelector('.cmp-knob')).boxShadow.includes('rgb(10, 108, 255)')`);

// 5. 点徽章 1：不应移动滑块
const b1 = JSON.parse(await v(`(() => { const r = document.querySelector('[data-badge="1"]').getBoundingClientRect(); return JSON.stringify({x:r.x+r.width/2,y:r.y+r.height/2}); })()`));
const before = await v(`document.querySelector('[data-handle]').getAttribute('aria-valuenow')`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: b1.x, y: b1.y });
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: b1.x, y: b1.y, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: b1.x, y: b1.y, button: 'left', clickCount: 1 });
await wait(250);
results.badgeClick = { before, after: await v(`document.querySelector('[data-handle]').getAttribute('aria-valuenow')`) };

// 6. 其它词条不破版
await goto(`${BASE}/#/web/tabs`);
const liA = JSON.parse(await v(`(() => { const r = document.querySelector('#anatomy li[data-idx="1"]').getBoundingClientRect(); return JSON.stringify({x:r.x+r.width/2,y:r.y+r.height/2}); })()`));
const layoutBefore = await v(`document.querySelector('.demo-stage').getBoundingClientRect().height + ':' + document.querySelectorAll('.demo-stage *').length`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: liA.x, y: liA.y });
await wait(350);
results.other = JSON.parse(await v(`JSON.stringify({
  ringOn: document.querySelectorAll('.part-ring-on').length,
  ring: [...document.querySelectorAll('.part-ring')].map(e => getComputedStyle(e).outlineColor + '|' + getComputedStyle(e).position),
  inlinePos: [...document.querySelectorAll('[data-part]')].filter(e => e.style.position).length
})`));

console.log(JSON.stringify(results, null, 1));
ws.close();
process.exit(0);
