// 交互冒烟测试：node qa-test.mjs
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
const errors = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text + ' ' + (m.params.exceptionDetails.exception?.description || ''));
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  }
};
await new Promise((r) => (ws.onopen = r));
await send('Runtime.enable');
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:8765/index.html' });
await new Promise((r) => setTimeout(r, 2000));

const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
};
const log = (k, v) => console.log(k.padEnd(28), v);

log('cards rendered', await ev("document.querySelectorAll('.card').length"));
log('hero input exists', await ev("!!document.querySelector('#hero-input')"));

// 搜索过滤
await ev(`(()=>{const i=document.querySelector('#hero-input');i.value='弹窗';i.dispatchEvent(new Event('input'));})()`);
log('filter 弹窗 → cards', await ev("document.querySelectorAll('.card').length"));
log('first result', await ev("document.querySelector('.card-title')?.textContent"));

// 命令面板
await ev(`document.querySelector('#search-trigger').click()`);
await new Promise((r) => setTimeout(r, 300));
log('palette open', await ev("document.querySelector('#palette-overlay').dataset.open"));
log('palette items', await ev("document.querySelectorAll('.palette-item').length"));
await ev(`(()=>{const i=document.querySelector('#palette-input');i.value='toast';i.dispatchEvent(new Event('input'));})()`);
await new Promise((r) => setTimeout(r, 200));
log('palette toast items', await ev("document.querySelectorAll('.palette-item').length"));
await ev(`(()=>{const e=new KeyboardEvent('keydown',{key:'Enter',bubbles:true});document.querySelector('#palette-input').dispatchEvent(e)})()`);
await new Promise((r) => setTimeout(r, 500));
log('hash after enter', await ev('location.hash'));

// 详情页
await send('Page.navigate', { url: 'http://127.0.0.1:8765/index.html#/web/toast' });
await new Promise((r) => setTimeout(r, 1500));
log('detail title', await ev("document.querySelector('.term-head h1')?.firstChild.textContent"));
log('anatomy rows', await ev("document.querySelectorAll('#anatomy li').length"));
log('demo parts in panel', await ev("document.querySelectorAll('#demo-panel [data-part]').length"));
await ev(`(()=>{const li=document.querySelector('#anatomy li');li.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true}));})()`);
log('lit after hover', await ev("document.querySelectorAll('#demo-panel [data-part].part-ring-on').length"));
log('code table rows', await ev("document.querySelectorAll('.code-table tr').length"));
log('prompt copy btn', await ev("!!document.querySelector('.copy-box .copy')"));

// markdown 按钮存在；主题切换
await ev(`document.querySelector('#theme-toggle').click()`);
log('dark toggled', await ev("document.documentElement.classList.contains('dark')"));
await ev(`document.querySelector('#theme-toggle').click()`);

// 双击查词
await ev(`(()=>{const r=document.createRange();const n=document.querySelector('.term-def').firstChild;r.selectNodeContents(n);const s=getSelection();s.removeAllRanges();s.addRange(r);const p=document.querySelector('.term-def');const rect=p.getBoundingClientRect();p.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,clientX:rect.x+20,clientY:rect.y+10}));})()`);
// 只选一个短词（>40 字是故意不弹的，整段选中会永远 false）
await ev(`(()=>{const p=document.querySelector('.term-def');const t=p.firstChild;const r=document.createRange();r.setStart(t,0);r.setEnd(t,4);const s=getSelection();s.removeAllRanges();s.addRange(r);const b=p.getBoundingClientRect();p.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,clientX:b.x+20,clientY:b.y+10}));})()`);
log('glossary pop', await ev("document.querySelector('#glossary-pop').dataset.open"));

// 移动端溢出
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: 'http://127.0.0.1:8765/index.html' });
await new Promise((r) => setTimeout(r, 1500));
log('mobile scrollWidth', await ev('document.documentElement.scrollWidth'));
log('mobile innerWidth', await ev('innerWidth'));

// 全部词条详情页无异常
const slugs = await ev('JSON.stringify(window.NTUI_TERMS.map(t=>t.slug))');
let bad = [];
for (const slug of JSON.parse(slugs)) {
  await ev(`location.hash = '#/${slug}'`);
  await new Promise((r) => setTimeout(r, 60));
  const ok = await ev(
    "!!document.querySelector('.term-head h1') && !!document.querySelector('#demo-panel .dm, #demo-panel .ntui-up, #demo-panel [class*=\"dm-\"]')"
  );
  if (!ok) bad.push(slug);
}
log('routes bad', bad.length ? bad.join(',') : 'none');
log('js errors', errors.length ? errors.slice(0, 3).join(' | ') : 'none');
ws.close();
process.exit(0);
