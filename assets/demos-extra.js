/* 补充 demo：与 demos.js 共用同一套 CSS，注册到 NTUI_DEMO_EXTRA */
(function () {
  const av = (txt, c) => `<span class="dm-avatar" style="background:${c}">${txt}</span>`;
  const P = (n) => `data-part="${n}"`;
  const ic = {
    search:
      '<svg width="9" height="9" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.2" stroke="currentColor" stroke-width="1.4"/><path d="M10.4 10.4 13.5 13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    check:
      '<svg width="8" height="8" viewBox="0 0 16 16" fill="none"><path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg width="7" height="7" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  };

  window.NTUI_DEMO_EXTRA = {
    /* ------------------------------ web ------------------------------ */
    'hover-card': () => `
      <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
        <div style="font-size:10.5px;line-height:1.7;max-width:200px;color:var(--muted-fg)">
          这段邀请来自 <span style="color:var(--blue);border-bottom:1px dashed currentColor" ${P(1)}>@林墨</span>，她在下面留了一段简介。
        </div>
        <div class="dm-card" style="padding:8px;display:flex;gap:7px;align-items:center;width:200px" ${P(2)}>
          ${av('LM', '#6b8afd')}
          <div><div style="font-size:10px;font-weight:600">林墨</div><div style="font-size:9px;color:var(--muted-fg)">产品设计师 · 上海</div></div>
          <button class="dm-btn sm" style="margin-left:auto">关注</button>
        </div>
      </div></div>`,

    'drag-and-drop': () => `
      <div class="dm" style="position:relative"><div class="dm-inner" style="display:grid;gap:5px">
        <div class="dm-card" style="padding:5px 8px;display:flex;align-items:center;gap:6px;font-size:10px;position:relative"><span style="position:absolute;right:-3px;bottom:-3px;width:7px;height:7px;border-radius:2px;background:var(--card);border:1px solid var(--border-strong)" ${P(2)}></span><span style="color:var(--muted-fg);letter-spacing:1px" ${P(1)}>⠿</span>首页改版</div>
        <div style="height:2px;border-radius:2px;background:var(--blue)" ${P(3)}></div>
        <div class="dm-card" style="padding:5px 8px;display:flex;align-items:center;gap:6px;font-size:10px;opacity:.5;border-style:dashed">
          <span style="color:var(--muted-fg);letter-spacing:1px">⠿</span>组件清单
        </div>
        <div class="dm-card" style="padding:5px 8px;display:flex;align-items:center;gap:6px;font-size:10px;border-color:var(--blue);background:var(--blue-soft)" ${P(4)}><span style="color:var(--muted-fg);letter-spacing:1px">⠿</span>图标库</div>
      </div>
        <div style="position:absolute;right:10px;bottom:10px;padding:4px 8px;border-radius:6px;background:var(--card);border:1px solid var(--border-strong);box-shadow:0 8px 18px -10px rgba(0,0,0,.5);font-size:9px;transform:rotate(-3deg);opacity:.9" ${P(5)}>首屏改版</div>
      </div>`,

    'time-pickers': () => `
      <div class="dm"><div style="display:flex;flex-direction:column;align-items:center;gap:8px">
        <div style="position:relative;width:66px;height:74px;overflow:hidden;border-radius:8px;background:var(--card);border:1px solid var(--border)" ${P(1)}>
          <div style="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);height:24px;background:var(--blue-soft)" ${P(1)}></div>
          <div style="display:grid;justify-items:center;padding-top:6px;gap:2px;position:relative" class="dm-mono">
            <span style="font-size:9px;color:var(--muted-fg);opacity:.5">08</span>
            <span style="font-size:14px;font-weight:600">09</span>
            <span style="font-size:9px;color:var(--muted-fg);opacity:.5">10</span>
            <span style="font-size:9px;color:var(--muted-fg);opacity:.3">11</span>
          </div>
        </div>
        <div class="dm-input dm-mono" style="width:96px;display:flex;align-items:center;justify-content:center;gap:5px;font-size:10.5px" ${P(2)}>
          <span style="background:var(--blue-soft);color:var(--blue);border-radius:3px;padding:0 2px">09</span>:
          <span>30</span>
          <span style="color:var(--muted-fg);font-size:8.5px">AM</span>
        </div>
        <div style="position:relative;width:52px;height:52px;border-radius:50%;background:var(--card);border:1px solid var(--border);display:grid;place-items:center" ${P(3)}>
          <span style="position:absolute;left:50%;top:50%;width:2px;height:19px;background:var(--blue);border-radius:1px;transform-origin:bottom center;transform:translate(-1px,-100%) rotate(38deg)"></span>
          <span style="position:absolute;inset:6px;border-radius:50%;border:1px dashed var(--border-strong);opacity:.6"></span>
          <span style="width:5px;height:5px;border-radius:50%;background:var(--blue)"></span>
        </div>
      </div></div>`,

    'text-scramble': () => `
      <div class="dm"><div style="display:grid;gap:8px;justify-items:center">
        <div class="dm-mono" style="font-size:15px;letter-spacing:.08em" ${P(1)}>D&#x2591;COD&#x2591;NG</div>
        <div style="font-size:9px;color:var(--muted-fg)">随机字符 → 逐位收敛</div>
      </div></div>`,

    /* ------------------------------ macOS ------------------------------ */
    'column-view': () => `
      <div class="dm"><div style="display:flex;gap:1px;width:100%;max-width:250px;height:96px;border:1px solid var(--border);border-radius:6px;overflow:hidden;background:var(--border)" ${P(1)}>
        ${['项目', '设计稿', '终稿.sketch'].map((col, ci) => `
          <div style="flex:1;background:var(--card);padding:4px 0;min-width:0">
            ${['设计', '工程', '文档'].map((n, i) => `
              <div style="display:flex;align-items:center;gap:3px;padding:2px 4px;font-size:8px;${ci === 0 && i === 0 ? 'background:var(--blue);color:#fff;' : ''}white-space:nowrap;overflow:hidden" ${ci === 0 && i === 0 ? P(3) : ''}>
                <span style="width:7px;height:7px;border-radius:1px;background:currentColor;opacity:.35;flex:none"></span>${n}
                <span style="margin-left:auto;font-size:6px;opacity:.6" ${ci === 0 && i === 0 ? P(2) : ''}>›</span>
              </div>`).join('')}
          </div>`).join('')}
      </div></div>`,

    'outline-view': () => `
      <div class="dm"><div class="dm-inner" style="display:grid;gap:1px;border:1px solid var(--border);border-radius:6px;background:var(--card);padding:4px">
        ${[['▾', 'src', 1], ['', 'components', 2], ['', 'hooks', 2], ['▸', 'docs', 1], ['▸', 'public', 1]].map(([tri, name, ind], i) => `
          <div style="display:flex;align-items:center;gap:4px;padding:2px 5px;border-radius:4px;font-size:9.5px;${i === 1 ? 'background:var(--blue-soft);color:var(--blue)' : ''}" ${i === 1 ? P(3) : ''}>
            <span style="width:8px;font-size:7px;color:var(--muted-fg)" ${i === 0 ? P(1) : ''}>${tri}</span>
            <span style="width:9px;height:9px;border-radius:2px;background:var(--muted);flex:none"></span>
            <span ${i === 2 ? P(2) : ''}>${name}</span>
          </div>`).join('')}
      </div></div>`,

    'path-bar': () => `
      <div class="dm"><div style="width:100%;max-width:240px;display:grid;gap:6px">
        <div class="dm-card" style="padding:8px;display:grid;gap:4px">
          <span style="height:5px;width:70%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:5px;width:88%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:5px;width:52%;border-radius:3px;background:var(--muted)"></span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;padding:3px 6px;border:1px solid var(--border);border-radius:5px;background:var(--card);font-size:8.5px;color:var(--muted-fg)" ${P(1)}>
          ${['Macintosh HD', '用户', '林墨', '项目'].map((n, i) => `<span style="display:flex;align-items:center;gap:2px;${i === 3 ? 'color:var(--fg)' : ''}" ${P(2)}><span style="width:7px;height:7px;border-radius:1px;background:var(--blue);opacity:.5"></span>${n}</span>${i < 3 ? '<span style="opacity:.4">›</span>' : ''}`).join('')}
        </div>
        <div style="font-size:8px;color:var(--muted-fg)" ${P(3)}>4 项，248.4 GB 可用</div>
      </div></div>`,

    'menu-bar-extra': () => `
      <div class="dm"><div style="width:100%;max-width:250px;display:grid;gap:8px">
        <div class="dm-menubar" style="font-size:8.5px">
          <span class="app-name" style="font-size:8.5px">访达</span>
          <span>文件</span><span>编辑</span>
          <span class="right">
            <span style="display:grid;place-items:center;padding:0 3px;border-radius:3px;background:rgba(120,130,145,.35)" ${P(2)}><span style="display:grid;place-items:center;width:13px;height:12px" ${P(1)}>${ic.search}</span></span>
            <span class="glyph"></span><span style="font-size:8px">14:05</span>
          </span>
        </div>
        <div class="dm-menu-pop" style="align-self:start;margin-left:auto;margin-right:26px" ${P(3)}>
          <div class="mi">打开主窗口</div><div class="sep"></div><div class="mi">偏好设置…</div><div class="mi">退出</div>
        </div>
      </div></div>`,

    'insertion-caret': () => `
      <div class="dm"><div style="display:grid;gap:8px;width:100%;max-width:210px">
        <div style="border:1px solid var(--border-strong);border-radius:6px;background:var(--card);padding:7px 9px;font-size:10.5px;line-height:1.7">
          今天先把<i style="display:inline-block;width:1.5px;height:12px;background:var(--blue);vertical-align:-2px;animation:caret 1.1s steps(1) infinite" ${P(1)}></i>稿子改完
        </div>
        <div style="font-size:8.5px;color:var(--muted-fg)" class="dm-mono">NSTextView.insertionPointColor</div>
      </div></div>`,

    'level-indicator': () => `
      <div class="dm"><div style="display:grid;gap:9px;width:100%;max-width:200px">
        <div style="display:flex;gap:2px" ${P(1)}>
          ${Array.from({ length: 12 }, (_, i) => `<span style="flex:1;height:9px;border-radius:1px;background:${i < 8 ? (i > 6 ? '#d97706' : 'var(--blue)') : 'var(--border-strong)'}" ${i === 7 ? P(2) : i === 9 ? P(3) : ''}></span>`).join('')}
        </div>
        <div style="display:flex;gap:2px;align-items:center;font-size:10px" ${P(4)}>
          ${Array.from({ length: 5 }, (_, i) => `<span style="color:${i < 3 ? '#febc2e' : 'var(--border-strong)'}">★</span>`).join('')}<span style="margin-left:6px;font-size:8.5px;color:var(--muted-fg)">3 / 5</span>
        </div>
      </div></div>`,

    'rule-editor': () => `
      <div class="dm"><div class="dm-inner" style="display:grid;gap:5px;font-size:9px">
        <div style="display:flex;align-items:center;gap:4px;color:var(--muted-fg)" ${P(1)}>
          <span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">符合以下全部条件</span>
        </div>
        ${[['名称', '包含', '设计'], ['日期', '晚于', '2026-01-01']].map(([a, b, c]) => `
          <div style="display:flex;align-items:center;gap:3px;padding-left:10px" ${P(3)}>
            ${[a, b, c].map((t) => `<span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">${t}</span>`).join('')}
            <span style="margin-left:auto;color:var(--muted-fg);font-size:10px" ${P(2)}>− +</span>
          </div>`).join('')}
        <div style="display:flex;align-items:center;gap:3px;padding-left:22px;color:var(--muted-fg)" ${P(4)}>
          <span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">任何</span>
          <span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">标签</span>
          <span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">包含</span>
          <span style="border:1px solid var(--border);border-radius:4px;padding:1px 5px;background:var(--card)">重要</span>
        </div>
      </div></div>`,

    'token-field': () => `
      <div class="dm"><div style="width:100%;max-width:210px;border:1px solid var(--border-strong);border-radius:6px;background:var(--card);padding:5px;display:flex;flex-wrap:wrap;gap:4px;align-items:center">
        ${['林墨', '张琪', '黄伟'].map((n, i) => `<span class="dm-chip" ${i === 0 ? P(2) : i === 1 ? P(1) : ''} style="${i === 0 ? 'outline:1px solid var(--blue)' : ''}">${n} ${ic.x}</span>`).join('')}
        <span style="font-size:9px;color:var(--muted-fg)">收件人…</span>
      </div></div>`,

    vibrancy: () => `
      <div class="dm" style="position:relative;overflow:hidden">
        <div style="position:absolute;inset:0;background:linear-gradient(130deg,#7aa8ff,#b58cff 45%,#ffb59a)"></div>
        <div style="position:relative;display:flex;width:100%;height:100%">
          <div style="width:42%;height:100%;background:rgba(255,255,255,.28);backdrop-filter:blur(12px);border-right:1px solid rgba(255,255,255,.35);padding:7px;display:grid;gap:4px;align-content:start" ${P(1)}>
            ${['收件箱', '已加星标', '草稿'].map((n, i) => `<div style="font-size:8.5px;color:${i === 0 ? '#1d1e21' : 'rgba(20,22,26,.65)'};${i === 0 ? 'background:rgba(255,255,255,.55);' : ''}border-radius:4px;padding:2px 5px;display:flex;align-items:center;gap:4px"><span style="width:6px;height:6px;border-radius:2px;background:currentColor;opacity:.5"></span>${n}</div>`).join('')}
          </div>
          <div style="flex:1;padding:8px;display:grid;gap:4px;align-content:start">
            <span style="height:5px;width:60%;border-radius:3px;background:rgba(255,255,255,.65)" ${P(2)}></span>
            <span style="height:5px;width:80%;border-radius:3px;background:rgba(255,255,255,.45)"></span>
          </div>
        </div>
      </div>`,

    'split-view': () => `
      <div class="dm"><div style="display:grid;gap:0;width:100%;max-width:240px">
        <div style="height:10px;border:1px solid var(--border-strong);border-bottom:0;border-radius:6px 6px 0 0;background:var(--muted);position:relative"><span style="position:absolute;left:36%;top:0;bottom:0;width:1px;background:var(--border-strong)" ${P(4)}></span></div>
        <div style="display:flex;height:84px;border:1px solid var(--border-strong);border-radius:0 0 6px 6px;overflow:hidden;background:var(--card)">
        <div style="width:36%;padding:6px;display:grid;gap:4px;align-content:start;background:color-mix(in srgb,var(--muted) 60%,var(--card))" ${P(1)}>
          ${Array.from({ length: 4 }, (_, i) => `<span style="height:6px;width:${80 - i * 12}%;border-radius:3px;background:${i === 0 ? 'var(--blue)' : 'var(--border)'}"></span>`).join('')}
        </div>
        <div style="width:6px;background:var(--border);cursor:col-resize;position:relative" ${P(2)}>
          <span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:10px;height:14px;border-radius:3px;background:var(--card);border:1px solid var(--border-strong);font-size:6px;display:grid;place-items:center;color:var(--muted-fg)" ${P(3)}>‹</span>
        </div>
        <div style="flex:1;padding:6px;display:grid;gap:4px;align-content:start">
          <span style="height:6px;width:70%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:6px;width:90%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:6px;width:56%;border-radius:3px;background:var(--muted)"></span>
        </div>
        </div>
      </div></div>`,

    'save-panel': () => `
      <div class="dm"><div class="dm-card" style="width:100%;max-width:220px;padding:9px;display:grid;gap:7px">
        <div style="font-size:10px;font-weight:600">存储为</div>
        <div style="display:flex;gap:5px;align-items:center">
          <input class="dm-input" value="设计规范.pdf" style="height:24px;font-size:9.5px" ${P(1)}>
          <span style="border:1px solid var(--border);border-radius:5px;padding:2px 5px;font-size:8.5px;color:var(--muted-fg)" ${P(2)}>⌄</span>
        </div>
        <div style="display:flex;align-items:center;gap:4px;font-size:8.5px;color:var(--muted-fg)">
          格式
          <span style="border:1px solid var(--border);border-radius:5px;padding:2px 6px;background:var(--card);color:var(--fg)" ${P(3)}>PDF ⌄</span>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:5px">
          <button class="dm-btn sm">取消</button><button class="dm-btn sm primary">存储</button>
        </div>
      </div></div>`,

    panel: () => `
      <div class="dm" style="position:relative">
        <div class="dm-card" style="width:72%;height:78px;opacity:.45"></div>
        <div class="dm-card" style="position:absolute;top:8px;right:6px;width:52%;padding:8px;display:grid;gap:6px;box-shadow:0 16px 30px -18px rgba(0,0,0,.5)" ${P(1)}>
          <div style="display:flex;align-items:center;gap:5px;font-size:9px;font-weight:600">工具<span style="margin-left:auto;color:var(--muted-fg);font-size:8px">⌃⌘T</span></div>
          <div style="display:flex;gap:4px">${['A', 'B', 'C'].map((t) => `<span style="width:14px;height:14px;border-radius:3px;border:1px solid var(--border);display:grid;place-items:center;font-size:7.5px">${t}</span>`).join('')}</div>
          <div style="height:4px;border-radius:2px;background:var(--muted)"></div>
        </div>
        <div style="position:absolute;left:6px;bottom:6px;width:46%;padding:6px;border-radius:7px;background:rgba(24,26,30,.82);color:#fff;font-size:8px;display:grid;gap:4px;backdrop-filter:blur(6px);box-shadow:0 12px 26px -16px rgba(0,0,0,.7)" ${P(2)}>
          <span style="opacity:.75">HUD 外观</span>
          <span style="height:3px;border-radius:2px;background:rgba(255,255,255,.28)"></span>
        </div>
      </div>`,

    popover: () => `
      <div class="dm"><div style="display:grid;gap:9px;justify-items:center">
        <div style="position:relative">
          <div class="dm-menu-pop" style="padding:8px 9px;min-width:118px" ${P(1)}>
            <div style="font-size:9px;font-weight:600;margin-bottom:4px">排序方式</div>
            <div class="mi" style="font-size:9px"><span class="dm-check" data-checked="true">${ic.check}</span>名称</div>
            <div class="mi" style="font-size:9px"><span class="dm-check"></span>修改日期</div>
          </div>
          <div style="position:absolute;left:50%;bottom:-6px;width:10px;height:10px;background:var(--card);border-right:1px solid var(--border-strong);border-bottom:1px solid var(--border-strong);transform:translateX(-50%) rotate(45deg)"></div>
        </div>
        <button class="dm-btn sm" ${P(2)}>排序 ⌄</button>
      </div></div>`,

    'popup-pulldown-combo': () => `
      <div class="dm"><div style="display:grid;gap:6px;justify-items:center">
        <div style="display:flex;align-items:center;border:1px solid var(--border-strong);border-radius:5px;background:var(--card);font-size:9.5px;overflow:hidden" ${P(1)}>
          <span style="padding:3px 8px">按名称排序</span>
          <span style="padding:3px 5px;border-left:1px solid var(--border);color:var(--muted-fg)" ${P(2)}>▼</span>
        </div>
        <div style="display:flex;align-items:center;border:1px solid var(--border-strong);border-radius:5px;background:var(--card);font-size:9.5px;width:118px" ${P(3)}>
          <span style="padding:3px 6px;flex:1;color:var(--muted-fg)">输入或选择…</span>
        </div>
        <div class="dm-menu-pop" style="min-width:96px">
          <div class="mi" style="font-size:9px;justify-content:space-between">按名称<span ${P(4)}>✓</span></div>
          <div class="mi" style="font-size:9px">按种类</div>
          <div class="mi" style="font-size:9px">按日期</div>
        </div>
      </div></div>`,

    'color-well': () => `
      <div class="dm"><div style="display:flex;gap:8px;align-items:center">
        <div style="width:34px;height:26px;border-radius:5px;background:linear-gradient(135deg,#5b8cff,#8f5bff);border:1px solid rgba(0,0,0,.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.4)" ${P(1)}></div>
        <div style="display:flex;align-items:center;border:1px solid var(--border-strong);border-radius:5px;overflow:hidden;background:var(--card)" ${P(2)}>
          <span style="padding:4px 6px;font-size:8.5px;color:var(--muted-fg)">⌄</span>
        </div>
        <div class="dm-card" style="padding:4px;display:grid;grid-template-columns:repeat(4,10px);gap:3px" ${P(3)}>
          ${['#5b8cff', '#8f5bff', '#34c759', '#ff9f43', '#ff5f57', '#0d9488', '#94a3b8', '#17181a'].map((c) => `<span style="width:10px;height:10px;border-radius:2px;background:${c}"></span>`).join('')}
        </div>
        <div style="display:grid;place-items:center;width:18px;height:18px;border:1px solid var(--border-strong);border-radius:50%;font-size:10px;color:var(--muted-fg)" ${P(4)}>⛏</div>
      </div></div>`,

    'combo-button': () => `
      <div class="dm"><div style="display:grid;gap:8px;justify-items:center">
        <div style="display:inline-flex;border:1px solid var(--border-strong);border-radius:6px;overflow:hidden;background:var(--card);font-size:9.5px" ${P(1)}>
          <span style="padding:4px 10px">共享</span>
          <span style="width:1px;background:var(--border)" ${P(3)}></span>
          <span style="padding:4px 6px" ${P(2)}>▾</span>
        </div>
        <div style="font-size:8.5px;color:var(--muted-fg)" class="dm-mono">NSComboButton · .split</div>
      </div></div>`,

    'disclosure-triangle': () => `
      <div class="dm"><div class="dm-inner" style="display:grid;gap:2px;font-size:9.5px">
        ${[['▾', '2026 年', 0], ['▾', '九月', 1], ['', '设计评审', 2], ['', '发布 1.4', 2], ['▸', '八月', 1]].map(([t, n, d]) => `
          <div style="display:flex;align-items:center;gap:5px;padding:2px 3px;padding-left:${6 + d * 12}px;${d === 1 ? 'font-weight:600' : ''};${n === '九月' ? 'background:var(--blue-soft)' : ''}" ${n === '九月' ? P(3) : n === '八月' ? P(2) : ''}>
            <span style="width:8px;font-size:7.5px;color:var(--muted-fg)" ${d === 1 ? P(1) : ''}>${t}</span>
            <span style="width:8px;height:8px;border-radius:2px;background:var(--muted);flex:none"></span>${n}
          </div>`).join('')}
      </div></div>`,

    'dock-badge': () => `
      <div class="dm"><div style="display:grid;gap:14px;justify-items:center">
        <div style="position:relative">
          <div style="width:42px;height:42px;border-radius:10px;background:linear-gradient(160deg,#8ab4ff,#3b6ff5);box-shadow:0 6px 14px -8px rgba(0,0,0,.6)" ${P(2)}></div>
          <span style="position:absolute;top:-5px;right:-7px;background:#ff3b30;color:#fff;font-size:8.5px;font-weight:600;border-radius:8px;padding:0 4px;min-width:14px;text-align:center;border:1px solid rgba(255,255,255,.5)" ${P(1)}>3</span>
        </div>
        <div style="font-size:8.5px;color:var(--muted-fg)" class="dm-mono">NSDockTile.badgeLabel</div>
      </div></div>`,

    inspector: () => `
      <div class="dm"><div class="dm-win" style="max-width:250px">
        <div class="tb"><span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span><span class="ttl">简报</span></div>
        <div class="bd">
          <div class="content" style="gap:5px"><span class="ln" style="width:72%"></span><span class="ln" style="width:90%"></span><span class="ln" style="width:48%"></span></div>
          <div style="width:2px;background:var(--border)" ${P(3)}></div>
          <div style="width:40%;background:color-mix(in srgb,var(--muted) 45%,var(--card));padding:6px;display:grid;gap:5px;align-content:start" ${P(1)}>
            <span style="font-size:7.5px;color:var(--muted-fg);letter-spacing:.06em" ${P(2)}>▾ 文本</span>
            <span style="height:5px;border-radius:2px;background:var(--border)"></span>
            <span style="height:5px;width:70%;border-radius:2px;background:var(--border)"></span>
            <span style="font-size:7.5px;color:var(--muted-fg);letter-spacing:.06em;margin-top:2px">排列</span>
            <div style="display:flex;gap:3px">${Array.from({ length: 4 }, () => `<span style="width:9px;height:9px;border-radius:2px;background:var(--border)"></span>`).join('')}</div>
          </div>
        </div>
      </div></div>`,


    'date-picker': () => `
      <div class="dm"><div class="dm-card" style="width:100%;max-width:178px;padding:7px 8px">
        <div style="display:flex;align-items:center;gap:6px;font-size:9px;color:var(--muted-fg);margin-bottom:5px">
          <span ${P(1)}>‹</span><span style="flex:1;text-align:center;color:var(--fg);font-weight:600">2026 年 9 月</span><span ${P(1)}>›</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:7px;color:var(--muted-fg)">
          ${['一','二','三','四','五','六','日'].map(d=>`<span>${d}</span>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-top:3px;font-size:8px;text-align:center">
          ${Array.from({length:35},(_,i)=>{
            const day=i-2; const inRange=day>=12&&day<=18; const start=day===12; const end=day===18; const today=day===15;
            return `<span style="padding:2px 0;border-radius:${start?'4px 0 0 4px':end?'0 4px 4px 0':'3px'};background:${start||end?'var(--blue)':inRange?'var(--blue-soft)':'transparent'};color:${start||end?'#fff':day<1||day>30?'transparent':'var(--fg)'};${today&&!start&&!end?'box-shadow:inset 0 0 0 1px var(--blue);color:var(--blue);':''}" ${start||end?P(2):(inRange&&!start&&!end&&!today)?P(3):today?P(4):''}>${day>0&&day<31?day:1}</span>`;
          }).join('')}
        </div>
      </div></div>`,

    scrim: () => `
      <div class="dm" style="position:relative" ${P(3)}>
        <div class="dm-card" style="width:76%;padding:9px;display:grid;gap:5px;opacity:.85">
          <span style="height:5px;width:60%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:5px;width:85%;border-radius:3px;background:var(--muted)"></span>
        </div>
        <div style="position:absolute;inset:0;background:rgba(10,12,16,.42);border-radius:6px" data-part="1"></div>
        <div style="position:absolute;inset:0;backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);border-radius:6px" ${P(2)}></div>
        <div class="dm-card" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:62%;padding:9px;display:grid;gap:6px;box-shadow:0 18px 34px -20px rgba(0,0,0,.6)">
          <span style="font-size:9.5px;font-weight:600">确认删除？</span>
          <span style="font-size:8.5px;color:var(--muted-fg)">删除后无法恢复。</span>
          <div style="display:flex;justify-content:flex-end;gap:4px"><button class="dm-btn sm">取消</button><button class="dm-btn sm primary">删除</button></div>
        </div>
      </div>`,

    'context-menu': () => `
      <div class="dm" style="position:relative">
        <div class="dm-card" style="padding:7px 9px;width:70%;display:flex;align-items:center;gap:6px;font-size:9.5px;opacity:.55">
          <span style="width:9px;height:9px;border-radius:2px;background:var(--blue);opacity:.6"></span>设计规范.sketch
        </div>
        <div class="dm-menu-pop" style="position:absolute;right:4px;top:34px;min-width:104px" data-part="1">
          <div class="mi" style="font-size:9px;justify-content:space-between;background:var(--blue);color:#fff;border-radius:4px">打开<span style="font-size:7.5px" ${P(3)}>⌘O</span></div>
          <div class="sep" ${P(2)}></div>
          <div class="mi" style="font-size:9px;justify-content:space-between">复制<span style="font-size:7.5px;color:var(--muted-fg)">⌘C</span></div>
          <div class="mi" style="font-size:9px;justify-content:space-between">重新命名<span style="font-size:7.5px;color:var(--muted-fg)">↵</span></div>
          <div class="sep"></div>
          <div class="mi" style="font-size:9px;justify-content:space-between">打开方式<span style="font-size:8px;opacity:.7" ${P(4)}>›</span></div>
        </div>
      </div>`,

    pointer: () => `
      <div class="dm"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;font-size:8px;color:var(--muted-fg)">
        ${[['↖','箭头'],['I','文本'],['✥','移动'],['⇔','缩放']].map(([g,l])=>`
          <div style="display:flex;align-items:center;gap:5px">
            <span style="display:grid;place-items:center;width:16px;height:16px;font-size:12px;color:var(--fg);background:var(--card);border:1px solid var(--border);border-radius:3px">${g}</span>${l}
          </div>`).join('')}
      </div></div>`,

    sheet: () => `
      <div class="dm"><div class="dm-win" style="max-width:230px;position:relative">
        <div class="tb"><span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span><span class="ttl">简报</span></div>
        <div style="padding:10px;display:grid;gap:5px">
          <span style="height:5px;width:70%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:5px;width:88%;border-radius:3px;background:var(--muted)"></span>
          <span style="height:5px;width:52%;border-radius:3px;background:var(--muted)"></span>
        </div>
        <div class="dm-card" style="position:absolute;left:8%;right:8%;top:22px;padding:8px;display:grid;gap:5px;box-shadow:0 -8px 24px -14px rgba(0,0,0,.5)" ${P(1)}>
          <span style="font-size:9px;font-weight:600">要保存更改吗？</span>
          <span style="font-size:8px;color:var(--muted-fg)">不保存将丢失本次修改。</span>
          <div style="display:flex;justify-content:flex-end;gap:4px"><button class="dm-btn sm">不保存</button><button class="dm-btn sm primary">保存</button></div>
        </div>
      </div></div>`,

    'focus-ring': () => `
      <div class="dm"><div style="display:grid;gap:9px;justify-items:center">
        <div class="dm-seg" style="border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)" ${P(1)}>
          <button aria-pressed="true">日</button><button aria-pressed="false">周</button>
        </div>
        <div style="font-size:8.5px;color:var(--muted-fg)" class="dm-mono">focusRingType</div>
      </div></div>`,

  };
})();
