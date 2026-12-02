// 用 CDP 精确设置视口并截图：node qa-shot.mjs <url> <out.png> <width> <height> [dark]
const [, , url, out, w = '390', h = '900', dark] = process.argv;

const targets = await (await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' })).json();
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
  width: +w,
  height: +h,
  deviceScaleFactor: 2,
  mobile: +w < 700,
  screenWidth: +w,
  screenHeight: +h,
});
if (dark) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
await send('Page.navigate', { url });
await new Promise((r) => setTimeout(r, 2500));
const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
const fs = await import('node:fs');
fs.writeFileSync(out, Buffer.from(data, 'base64'));
const metrics = await send('Runtime.evaluate', {
  expression: 'JSON.stringify({w: innerWidth, sw: document.documentElement.scrollWidth, y: scrollY})',
  returnByValue: true,
});
console.log(metrics.result.value);
ws.close();
process.exit(0);
