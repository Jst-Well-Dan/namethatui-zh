/* ==========================================================================
   NameThatUI 中文版 · 卡片 / 详情页 demo
   每个渲染器返回一段 HTML；带 data-part="N" 的元素会在悬停解剖条目时高亮。
   ========================================================================== */
(function () {
  const D = {};

  /* ---------------------------- 小零件 ---------------------------- */
  const ic = {
    search:
      '<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.2" stroke="currentColor" stroke-width="1.4"/><path d="M10.4 10.4 13.5 13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    chev:
      '<svg width="8" height="8" viewBox="0 0 16 16" fill="none"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check:
      '<svg width="8" height="8" viewBox="0 0 16 16" fill="none"><path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 5.5v-2A1.5 1.5 0 0 0 9 2H4a1.5 1.5 0 0 0-1.5 1.5V9A1.5 1.5 0 0 0 4 10.5h1.5" stroke="currentColor" stroke-width="1.4"/></svg>',
    x: '<svg width="8" height="8" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    plus:
      '<svg width="9" height="9" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    arrow:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3.5 10.5 10.6 3.4M5 3.2h7.8v7.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M4 6.5a4 4 0 1 1 8 0c0 3 1.2 4 1.2 4H2.8S4 9.5 4 6.5Z" stroke="currentColor" stroke-width="1.3"/><path d="M6.5 13a1.6 1.6 0 0 0 3 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    up: '<svg width="10" height="10" viewBox="0 0 16 16" fill="none"><path d="M8 12.5v-9M4 7.5 8 3.5l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chat:
      '<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M13.5 7.6c0 2.7-2.5 4.9-5.5 4.9-.7 0-1.4-.1-2-.3L3 13.5l1-2.4C2.8 10.2 2 8.9 2 7.6 2 4.9 4.5 2.8 7.5 2.8s6 2 6 4.8Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    folder:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M2.5 4.5A1 1 0 0 1 3.5 3.5h2.2l1.2 1.4h4.6a1 1 0 0 1 1 1v6.6a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1V4.5Z" stroke="currentColor" stroke-width="1.2"/></svg>',
    doc:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M4 2.5h5l3 3v8H4V2.5Z" stroke="currentColor" stroke-width="1.2"/><path d="M9 2.5v3h3" stroke="currentColor" stroke-width="1.2"/></svg>',
    image:
      '<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="7" r="1.1" fill="currentColor"/><path d="M4 11.5 7 8.6l2 1.9 1.6-1.4 1.4 1.4" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  };
  const av = (txt, c, part) => `<span class="dm-avatar" ${part ? P(part) : ''} style="background:${c}">${txt}</span>`;
  const P = (n) => `data-part="${n}"`;

  /* ---------------------------- 定制 demo ---------------------------- */

  D.toast = () => `
    <div class="dm dm-toast-stage">
      <div class="dm-inner" style="display:grid;gap:7px;justify-items:start">
        <div style="font-size:10.5px;color:var(--muted-fg)">编辑已保存</div>
        <button class="dm-btn" data-act="toast">保存更改</button>
      </div>
      <div class="dm-toast-stack" data-toast-slot ${P(1)}>
        <div class="dm-toast"><span class="ok">${ic.check}</span><span ${P(2)}>更改已保存</span><span class="undo" ${P(3)}>撤销</span></div>
      </div>
    </div>`;

  D.tabs = () => `
    <div class="dm"><div class="dm-inner dm-tabs">
      <div class="dm-tablist" ${P(1)}>
        <button class="dm-tab" data-act="tab" data-i="0" aria-selected="true" ${P(2)}>概览</button>
        <button class="dm-tab" data-act="tab" data-i="1" aria-selected="false" ${P(2)}>活动</button>
        <button class="dm-tab" data-act="tab" data-i="2" aria-selected="false" ${P(2)}>设置</button>
      </div>
      <div class="dm-tabpanel" ${P(3)}>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="sq"></span><span class="bar w40"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="sq"></span><span class="bar"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="sq"></span><span class="bar w25"></span></div>
      </div>
    </div></div>`;

  D.accordion = () => `
    <div class="dm"><div class="dm-inner dm-acc">
      ${[
        ['运费与配送', '满 ¥199 免运费，一般 2–3 个工作日送达。', true],
        ['退换政策', '签收后 14 天内可无理由退货。', false],
        ['发票说明', '下单时填写抬头，出库后自动开具电子发票。', false],
      ]
        .map(
          ([t, b, open], i) => `
        <div class="dm-acc-item" ${open ? 'data-open="true"' : ''}>
          <button class="dm-acc-head" data-act="acc" ${P(1)}>${t}<span class="chev" ${P(2)}>${ic.chev}</span></button>
          <div class="dm-acc-body" ${P(3)}>${b}</div>
        </div>`
        )
        .join('')}
    </div></div>`;

  D['switch-checkbox-radio'] = () => `
    <div class="dm"><div class="dm-inner dm-switch-set">
      <div class="dm-switch-row">
        <button class="dm-switch" role="switch" aria-checked="true" data-act="switch" ${P(2)}><i class="dm-switch-thumb" ${P(1)}></i></button>
        <span>自动保存</span>
      </div>
      <div class="dm-switch-row" ${P(3)}>
        <span class="dm-check" data-checked="true" data-act="check">${ic.check}</span>
        <span>同时同步到云端</span>
      </div>
      <div class="dm-switch-row" style="gap:8px" ${P(4)}>
        <span class="dm-radio" data-checked="true" data-act="radio" data-group="r1"></span><span>每月</span>
        <span class="dm-radio" data-act="radio" data-group="r1"></span><span>每年</span>
      </div>
    </div></div>`;

  D['toggle-group'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <div class="dm-seg" ${P(1)}>
        <button data-act="seg" aria-pressed="true">日</button>
        <button data-act="seg" aria-pressed="false">周</button>
        <button data-act="seg" aria-pressed="false">月</button>
        <button data-act="seg" aria-pressed="false">年</button>
      </div>
      <div style="display:flex;align-items:flex-end;gap:3px;height:44px" ${P(2)}>
        ${[38, 62, 48, 74, 92, 60, 84].map((h) => `<span style="width:9px;height:${h}%;border-radius:3px;background:var(--blue);opacity:.85"></span>`).join('')}
      </div>
    </div></div>`;

  D['segmented-control'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <div class="dm-seg" style="padding:3px" ${P(1)}>
        <button data-act="seg" aria-pressed="true">天</button><span class="seg-div" ${P(2)}></span>
        <button data-act="seg" aria-pressed="false">周</button><span class="seg-div" ${P(2)}></span>
        <button data-act="seg" aria-pressed="false">月</button>
      </div>
      <div class="dm-mono" style="font-size:9px;color:var(--muted-fg)">NSSegmentedControl</div>
    </div></div>`;

  D.stepper = () => `
    <div class="dm"><div style="display:grid;gap:9px;justify-items:center">
      <div style="display:flex;align-items:center;gap:9px">
        <span style="font-size:10.5px;color:var(--muted-fg)">份数</span>
        <div class="dm-stepper" ${P(1)}>
          <span class="v" data-stepper-val>2</span>
          <span style="display:grid">
            <span class="b" data-act="step" data-dir="1" style="border-bottom:1px solid var(--border)" ${P(1)}>▲</span>
            <span class="b" data-act="step" data-dir="-1" ${P(2)}>▼</span>
          </span>
        </div>
      </div>
      <div class="dm-mono" style="font-size:9px;color:var(--muted-fg)">NSStepper</div>
    </div></div>`;

  D.slider = () => `
    <div class="dm"><div style="display:grid;gap:9px;width:100%;max-width:210px" ${P(1)}>
      <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--muted-fg)">
        <span>音量</span><span class="dm-mono" data-slider-val>58</span>
      </div>
      <div class="dm-slider" data-act="slider">
        <div class="track" ${P(3)}><div class="fill" style="width:58%" ${P(2)}></div><div class="knob" style="left:58%" ${P(1)}></div></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:7.5px;color:var(--muted-fg);letter-spacing:.12em" ${P(4)}>| | | | | | | | |</div>
    </div></div>`;

  D['progress-indicators'] = () => `
    <div class="dm"><div class="dm-inner dm-prog">
      <div style="display:flex;align-items:center;gap:14px">
        <div class="dm-spinner" ${P(1)}></div>
        <div class="dm-ring" ${P(2)}><span ${P(5)}>66%</span></div>
      </div>
      <div class="dm-bar" ${P(4)}><i ${P(3)}></i></div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">加载中 · 3 / 5 已完成</div>
    </div></div>`;

  D['skeleton-spinner'] = () => `
    <div class="dm"><div class="sku-wrap">
      <div class="sku-cards">
        <div class="sku-card">
          <span class="sku-label">骨架屏</span>
          <div class="sku-body" aria-busy="true">
            <div class="sku-block" ${P(1)}><span class="sku-sweep" ${P(3)}></span></div>
            <div class="sku-line" style="width:100%" ${P(2)}></div>
            <div class="sku-line" style="width:62%"></div>
          </div>
        </div>
        <div class="sku-card">
          <span class="sku-label">转圈</span>
          <div class="sku-body sku-center" role="status">
            <div class="sku-spinner" ${P(4)}></div>
            <span class="sku-sronly">加载中</span>
          </div>
        </div>
      </div>
      <button class="sku-replay" data-act="replay">↺ 重播</button>
    </div></div>`;

  D['avatar-group'] = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div class="dm-avatars" ${P(1)}>
        ${av('LM', '#6b8afd', 3)}${av('ZQ', '#e0739b')}${av('HW', '#3aa981')}${av('CY', '#c98d3e')}
        <span class="more" ${P(4)}>+7</span>
      </div>
      <div style="display:flex;gap:6px;align-items:center;font-size:10px;color:var(--muted-fg)" ${P(2)}>
        <span class="dm-dot" style="background:#34c759"></span> 4 人在线
      </div>
    </div></div>`;

  D['badge-chip-pill'] = () => `
    <div class="dm"><div class="dm-inner dm-badges" style="justify-content:center">
      <span class="dm-badge" ${P(1)}>新功能</span>
      <span class="dm-badge green" ${P(2)}>已通过</span>
      <span class="dm-badge red">3 条报错</span>
      <span class="dm-chip" ${P(3)}>设计 ${ic.x}</span>
      <span class="dm-chip">工程 ${ic.x}</span>
      <span class="dm-badge gray" ${P(4)}>草稿</span>
    </div></div>`;

  D.breadcrumbs = () => `
    <div class="dm"><div class="dm-inner">
      <div class="dm-crumbs" ${P(1)}>
        <span class="crumb">首页</span><span class="sep">/</span>
        <span class="crumb" ${P(3)}>…</span><span class="sep">/</span>
        <span class="crumb">视觉词典</span><span class="sep">/</span>
        <span class="cur" ${P(2)}>面包屑导航</span>
      </div>
      <div style="margin-top:14px" class="wire-block">
        <div class="wire-caption">当前页面</div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar w40"></span></div>
      </div>
    </div></div>`;

  D.steps = () => `
    <div class="dm"><div class="dm-inner">
      <div class="dm-steps" ${P(1)}>
        <div class="dm-step done" ${P(3)}><span class="b">${ic.check}</span><span class="l" ${P(5)}>购物车</span></div>
        <div class="dm-step-line" ${P(2)}></div>
        <div class="dm-step cur" ${P(4)}><span class="b">2</span><span class="l" ${P(5)}>收货信息</span></div>
        <div class="dm-step-line" ${P(2)}></div>
        <div class="dm-step"><span class="b">3</span><span class="l" ${P(5)}>支付</span></div>
      </div>
      <div style="display:grid;gap:6px;margin-top:16px">
        <div class="dm-input" style="display:flex;align-items:center;color:var(--muted-fg)">北京市朝阳区…</div>
        <div class="dm-input" style="display:flex;align-items:center;color:var(--muted-fg)">138 0000 0000</div>
      </div>
    </div></div>`;

  D.pagination = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div class="dm-pager" ${P(1)}>
        <button ${P(2)}>‹</button><button>1</button><button aria-current="page">2</button><button>3</button>
        <span class="dots" ${P(3)}>…</span><button>24</button><button ${P(2)}>›</button>
      </div>
      <div class="dm-pager" ${P(4)}>
        <span class="dm-dot" style="background:var(--fg);width:5px;height:5px"></span>
        <span class="dm-dot" style="width:5px;height:5px"></span>
        <span class="dm-dot" style="width:5px;height:5px"></span>
      </div>
    </div></div>`;

  D['otp-input'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <div style="font-size:10.5px;color:var(--muted-fg)">输入 6 位验证码</div>
      <div class="dm-otp" data-act="otp" ${P(1)}>
        ${['4', '8', '2', '', '', ''].map((v, i) => `<input inputmode="numeric" maxlength="1" value="${v}" ${i === 3 ? P(2) : ''}>${i === 2 ? `<span class="otp-sep" ${P(3)}></span>` : ''}`).join('')}
      </div>
      <button class="dm-btn primary sm">验证</button>
    </div></div>`;

  D['chat-bubble'] = () => `
    <div class="dm"><div class="dm-inner dm-chat">
      <div class="dm-bubble" ${P(1)}>这版按钮的圆角是不是有点大？</div>
      <div class="dm-bubble me" ${P(2)}>改成 8px 了，你看下新的截图</div>
      <div class="dm-bubble">好多了 👍</div>
      <div class="dm-typing" ${P(4)}><i></i><i></i><i></i></div>
      <div style="display:flex;align-items:center;gap:5px;margin-top:2px">
        <div class="dm-input" style="height:24px;display:flex;align-items:center;font-size:10px;color:var(--muted-fg)">回复…</div>
        <button class="dm-btn blue sm" ${P(3)}>发送</button>
      </div>
    </div></div>`;

  D.card = () => `
    <div class="dm"><div class="dm-carddemo" ${P(1)}>
      <div class="media" ${P(2)}></div>
      <div class="body">
        <div class="ttl" ${P(3)}>山间小屋</div>
        <div class="txt" ${P(4)}>两室一厅 · 可住 4 人 · 带壁炉</div>
      </div>
      <div class="foot" ${P(5)}>
        <button class="dm-btn sm primary">立即预订</button>
        <button class="dm-btn sm">详情</button>
      </div>
    </div></div>`;

  D.timeline = () => `
    <div class="dm"><div class="dm-inner dm-timeline">
      ${[
        ['09:12', '创建了草稿', true],
        ['10:40', '提交审核', true],
        ['14:05', '审核通过', true],
        ['—', '等待发布', false],
      ]
        .map(
          ([t, x, fill], i) => `
        <div class="dm-tl-item" ${i === 0 ? P(1) : ''} ${i === 1 ? P(2) : ''} ${i === 3 ? P(4) : ''}>
          <div class="dm-tl-dot ${fill ? 'fill' : ''}"></div>
          <div><div class="dm-tl-t" ${i === 0 ? P(3) : ''}>${t}</div><div class="dm-tl-x">${x}</div></div>
        </div>`
        )
        .join('')}
    </div></div>`;

  D['status-dot'] = () => `
    <div class="dm"><div class="dm-inner dm-presence">
      ${[
        ['LM', '#6b8afd', '#34c759', '在线'],
        ['ZQ', '#e0739b', '#febc2e', '离开'],
        ['HW', '#3aa981', '#ff5f57', '勿扰'],
        ['CY', '#c98d3e', 'var(--border-strong)', '离线'],
      ]
        .map(
          ([t, c, d, l], i) => `
        <div class="dm-presence-row">
          <span class="dm-presence-avatar" ${P(4)}>${av(t, c)}<span class="ping" ${i === 0 ? P(3) : ''}></span><span class="sd" style="background:${d}" ${i === 0 ? P(1) : i === 1 ? P(2) : ''}></span></span>
          <span>${t}</span><span style="margin-left:auto;color:var(--muted-fg);font-size:9.5px">${l}</span>
        </div>`
        )
        .join('')}
    </div></div>`;

  D['empty-state'] = () => `
    <div class="dm"><div class="dm-empty">
      <div class="art" ${P(1)}>${ic.folder}</div>
      <div class="t">还没有项目</div>
      <div class="s">新建一个项目，或者在设置里导入已有的文件夹。</div>
      <button class="dm-btn primary sm" ${P(2)}>新建项目</button>
    </div></div>`;

  D['form-field'] = () => `
    <div class="dm"><div class="dm-inner dm-form">
      <label class="dm-label" ${P(1)}>邮箱地址<span style="color:#e5484d" ${P(2)}> *</span></label>
      <input class="dm-input" value="hi@example" ${P(3)}>
      <div class="dm-err" ${P(5)}>请输入完整的邮箱地址</div>
      <div class="dm-hint" ${P(4)}>我们只会用它给你发账单。</div>
    </div></div>`;

  D['choice-cards'] = () => `
    <div class="dm"><div class="dm-inner dm-choices">
      ${[
        ['基础版', '适合个人 · ¥0'],
        ['专业版', '适合小团队 · ¥49/月'],
        ['团队版', '适合组织 · ¥199/月'],
      ]
        .map(
          ([t, s], i) => `
        <div class="dm-choice" data-act="choice" ${i === 1 ? 'data-checked="true"' : ''} ${i === 0 ? P(1) : ''}>
          <span class="dm-radio" ${i === 1 ? P(2) : ''}></span>
          <span><span class="t">${t}</span><br><span class="s" ${i === 1 ? P(3) : ''}>${s}</span></span>
        </div>`
        )
        .join('')}
    </div></div>`;

  D.alert = () => `
    <div class="dm"><div class="dm-alert" ${P(1)}>
      <div class="ic" ${P(1)}>${ic.image}<span class="warn">!</span></div>
      <div class="m" ${P(2)}>要删除「设计稿.sketch」吗？</div>
      <div class="i" ${P(3)}>此操作无法撤销，文件会从所有设备中移除。</div>
      <label style="display:flex;align-items:center;gap:5px;font-size:8.5px;color:var(--muted-fg)" ${P(4)}><span style="width:9px;height:9px;border-radius:2px;border:1px solid var(--border-strong)"></span>不再询问</label>
      <div class="btns" ${P(5)}>
        <button class="dm-btn sm">取消</button>
        <button class="dm-btn sm blue">删除</button>
      </div>
    </div></div>`;

  D['command-palette'] = () => `
    <div class="dm"><div class="dm-pal">
      <div class="q" ${P(1)}>${ic.search} 搜索命令… <span style="margin-left:auto">⌘K</span></div>
      <div class="rows" ${P(2)}>
        <div class="r" data-active="true" ${P(3)}>${ic.doc} 新建文件<span style="margin-left:auto" class="dm-mono" ${P(4)}>⌘N</span></div>
        <div class="r">${ic.folder} 打开最近</div>
        <div class="r">${ic.image} 导出为 PNG</div>
        <div class="r" style="color:var(--muted-fg)">切换到深色模式</div>
      </div>
    </div></div>`;

  D['waffle-menu'] = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div class="dm-card" style="padding:8px;display:grid;grid-template-columns:repeat(3,18px);gap:6px" ${P(1)}>
        ${['#4285f4', '#34a853', '#fbbc05', '#ea4335', '#7c3aed', '#0a6cff', '#0d9488', '#d97706', '#e0739b']
          .map((c) => `<span style="width:18px;height:18px;border-radius:4px;background:${c};opacity:.85"></span>`)
          .join('')}
      </div>
      <div class="dm-waffle" ${P(2)}>${'<i></i>'.repeat(9)}</div>
    </div></div>`;

  D['bottom-navigation'] = () => `
    <div class="dm"><div class="dm-phone" ${P(1)}>
      <div class="screen">
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar w40"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar w25"></span></div>
      </div>
      <div class="dm-tabbar" ${P(2)}>
        <span class="ti on" ${P(3)}><span class="shape"></span>首页</span>
        <span class="ti"><span class="shape"></span>搜索</span>
        <span class="ti"><span class="shape"></span>消息<span style="margin-left:2px;font-size:7px;line-height:1.5;background:#ff3b30;color:#fff;border-radius:999px;padding:0 3px" ${P(4)}>3</span></span>
        <span class="ti"><span class="shape"></span>我的</span>
      </div>
      <div style="height:7px;background:color-mix(in srgb,var(--fg) 10%,transparent)" ${P(5)}></div>
    </div></div>`;

  D['three-dots'] = () => `
    <div class="dm"><div class="dm-inner dm-dots-set">
      <div class="dm-dots-row" ${P(1)}><span class="dm-dots-btn">${'<i></i>'.repeat(3)}</span>横向 · 更多操作</div>
      <div class="dm-dots-row" ${P(2)}><span class="dm-dots-btn col">${'<i></i>'.repeat(3)}</span>纵向 · 菜单</div>
      <div class="dm-dots-row" ${P(3)}><span class="dm-dots-btn col" style="gap:2px"><i style="width:9px;height:1.4px;border-radius:1px"></i><i style="width:9px;height:1.4px;border-radius:1px"></i><i style="width:9px;height:1.4px;border-radius:1px"></i></span>三横线 · 导航</div>
      <div class="dm-dots-row" ${P(4)}><span style="font-size:9px;padding:2px 7px;border-radius:5px;border:1px solid var(--border)">打开…</span>文字省略号 · 会弹窗</div>
    </div></div>`;

  D.marquee = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:8px">
      <div class="dm-marquee" ${P(1)}>
        <div class="track">
          ${[0, 1]
            .map(
              () => `<div class="grp">${['设计系统', '组件库', '图标', '动效', '无障碍'].map((t) => `<span class="item">${t}</span>`).join('')}</div>`
            )
            .join('')}
        </div>
      </div>
      <div style="text-align:center;font-size:9px;color:var(--muted-fg)" class="dm-mono">14s linear · translateX(-50%)</div>
    </div></div>`;

  D.dock = () => `
    <div class="dm"><div style="display:grid;gap:14px;justify-items:center">
      <div class="dm-dock" ${P(1)}>
        <span class="app has-run" style="background:linear-gradient(160deg,#8ab4ff,#3b6ff5)"></span>
        <span class="app has-run" style="background:linear-gradient(160deg,#ffd58a,#ff9f43)"></span>
        <span class="app" style="background:linear-gradient(160deg,#b7f0c4,#34c759)"></span>
        <span class="app has-run" style="background:linear-gradient(160deg,#e3b8ff,#9b51e0)"></span>
        <span class="sep" ${P(2)}></span>
        <span class="app" ${P(3)} style="background:linear-gradient(160deg,#cfe3ff,#7fa8f0)"></span>
        <span class="app" style="background:linear-gradient(160deg,#dfe4ea,#aab2bd);display:grid;place-items:center;color:#4a5563" ${P(4)}>${ic.folder}</span>
        <span class="app" style="background:linear-gradient(160deg,#ff9aa2,#e40014)"></span>
      </div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">NSDockTile</div>
    </div></div>`;

  D['menu-bar'] = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:10px">
      <div class="dm-menubar" ${P(1)}>
        <span class="app-name"></span>
        <span>文件</span><span>编辑</span><span>显示</span><span>窗口</span><span>帮助</span>
        <span class="right" ${P(2)}><span style="display:inline-grid;place-items:center;border-radius:4px;padding:1px 3px;background:var(--muted)" ${P(4)}><span ${P(3)}>${ic.bell}</span></span><span class="glyph"></span><span style="font-size:8.5px">周二 14:05</span></span>
      </div>
      <div class="dm-menu-pop" style="align-self:start;margin-left:22px" ${P(5)}>
        <div class="mi">关于本机</div>
        <div class="sep" ${P(7)}></div>
        <div class="mi" data-active="true" ${P(6)}>系统设置…<span style="margin-left:auto;color:var(--muted-fg);font-size:8px" ${P(8)}>⌘,</span></div>
        <div class="mi">App Store…</div>
        <div class="sep"></div>
        <div class="mi">睡眠</div>
      </div>
    </div></div>`;

  D.window = () => `
    <div class="dm"><div class="dm-win" style="position:relative" ${P(1)}>
      <div class="tb" ${P(2)}>
        <div style="display:flex;align-items:center;gap:6px;flex:1;min-width:0" ${P(4)}>
          <span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span>
          <span class="ttl" style="margin:0" ${P(3)}>项目</span>
          <span style="display:flex;gap:3px;align-items:center" ${P(5)}>${ic.plus}${ic.image}</span>
          <span style="display:flex;margin-left:4px" ${P(6)}>${ic.search}</span>
          <span style="display:flex;gap:3px;margin-left:auto" ${P(8)}><i style="width:13px;height:4px;border-radius:2px;background:var(--border-strong)"></i><i style="width:13px;height:4px;border-radius:2px;background:var(--border-strong)"></i></span>
        </div>
      </div>
      <div style="height:1px;background:var(--border)" ${P(7)}></div>
      <div class="bd">
        <div class="sidebar">
          <div class="row on" style="width:80%"></div><div class="row" style="width:64%"></div><div class="row" style="width:72%"></div><div class="row" style="width:52%"></div>
        </div>
        <div class="content">
          <div class="ln" style="width:70%"></div><div class="ln" style="width:90%"></div><div class="ln" style="width:56%"></div>
        </div>
      </div>
      <div style="position:absolute;right:0;bottom:0;width:3px;height:14px;background:var(--border-strong);border-radius:2px" ${P(9)}></div>
    </div></div>`;

  D.sidebar = () => `
    <div class="dm"><div style="width:100%;max-width:180px;display:grid;gap:8px">
      <div style="display:flex;align-items:center;background:var(--muted);border-radius:6px;padding:3px 6px;font-size:9px;color:var(--muted-fg)"><span style="display:inline-flex;align-items:center;gap:4px;padding:1px 5px;border-radius:4px;background:var(--card);box-shadow:0 1px 2px rgba(0,0,0,.12)" ${P(4)}>◨ 侧边栏</span></div>
      <div class="dm-sb" ${P(1)}>
        <div class="grp" ${P(2)}>收藏</div>
        <div class="it on" ${P(3)}><span class="ico"></span>所有项目</div>
        <div class="it"><span class="ico"></span>最近使用</div>
        <div class="grp">标签</div>
        <div class="it"><span class="ico" style="background:#e0739b"></span>设计</div>
        <div class="it"><span class="ico" style="background:#3aa981"></span>工程</div>
      </div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg);text-align:center">NavigationSplitView</div>
    </div></div>`;

  D['traffic-lights'] = () => `
    <div class="dm"><div style="display:grid;gap:14px;justify-items:center">
      <div class="mac-titlebar" style="border-radius:8px;border:1px solid var(--border);padding:9px 11px" ${P(1)}>
        <span class="mac-lights">
          <span class="mac-light r" ${P(1)}><i class="dirty" ${P(4)}></i></span><span class="mac-light y" ${P(2)}></span><span class="mac-light g" ${P(3)}></span>
        </span>
        <span class="ttl">访达</span>
      </div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">关闭 · 最小化 · 全屏</div>
    </div></div>`;

  D['floating-buttons'] = () => `
    <div class="dm-fab-stack">
      <div class="dm-card" style="width:78%;padding:10px;display:grid;gap:6px">
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar w40"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar"></span></div>
        <div class="wire-row" style="border:0;background:transparent;padding:0"><span class="bar w25"></span></div>
      </div>
      <div class="dm-fab" ${P(1)}>${ic.chat}</div>
      <div style="position:absolute;right:12px;bottom:84px;display:grid;gap:5px" ${P(2)}>
        <span class="dm-fab up" style="position:static">${ic.plus}</span>
        <span class="dm-fab up" style="position:static">${ic.doc}</span>
      </div>
      <div class="dm-fab" style="right:52px;width:26px;height:26px" ${P(3)}>${ic.chat}</div>
      <div style="position:absolute;right:52px;bottom:48px;font-size:8px;padding:4px 7px;border-radius:8px;background:var(--card);border:1px solid var(--border);box-shadow:var(--shadow-sm);white-space:nowrap" ${P(4)}>需要帮忙吗？</div>
      <div class="dm-fab up" ${P(5)}>${ic.up}</div>
    </div>`;

  D['comparison-slider'] = () => {
    const hs = [38, 52, 44, 66, 58, 80, 100];
    const barsAfter = hs
      .map((h, i) => `<span class="cmp-bar${i === hs.length - 1 ? ' on' : ''}" style="height:${h}%"></span>`)
      .join('');
    const barsBefore = hs.map((h) => `<span class="cmp-bar skel" style="height:${h}%"></span>`).join('');
    return `
    <div class="dm dm-cmp">
      <div class="cmp" data-act="compare">
        <div class="cmp-frame">
          <div class="cmp-layer" data-layer="after">
            <span class="cmp-tag after">修改后</span>
            <div class="cmp-kpi">
              <span class="cmp-kpi-label">收入</span>
              <div class="cmp-kpi-row">
                <span class="cmp-kpi-val">$48.2k</span>
                <span class="cmp-kpi-delta">+12%</span>
              </div>
            </div>
            <div class="cmp-select"><span>每周</span><i class="cmp-chev"></i></div>
            <div class="cmp-bars">${barsAfter}</div>
          </div>
          <div class="cmp-clip">
            <div class="cmp-layer" data-layer="before">
              <span class="cmp-tag before">修改前</span>
              <div class="cmp-kpi">
                <span class="cmp-skel" style="width:42px;height:7px"></span>
                <div class="cmp-kpi-row">
                  <span class="cmp-skel" style="width:68px;height:16px"></span>
                  <span class="cmp-skel-dash" style="width:34px;height:16px;border-radius:999px"></span>
                </div>
              </div>
              <div class="cmp-select skel"><span class="cmp-skel-dash" style="width:62px;height:20px;border-radius:6px"></span></div>
              <div class="cmp-bars">${barsBefore}</div>
            </div>
          </div>
        </div>
        <div class="cmp-divider">
          <span class="cmp-line" ${P(1)}><span class="cmp-line-core"></span></span>
          <button type="button" class="cmp-badge divider" data-badge="1" data-goto="1" aria-label="第 1 部分：分割线">1</button>
          <div class="cmp-knob-wrap">
            <div class="cmp-knob" data-handle role="slider" tabindex="0" aria-label="修改前 / 修改后" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52" aria-valuetext="52% 修改前" ${P(2)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5"></path><path d="m15 7 5 5-5 5"></path></svg>
            </div>
            <button type="button" class="cmp-badge knob" data-badge="2" data-goto="2" aria-label="第 2 部分：拖动旋钮">2</button>
          </div>
        </div>
        <p class="cmp-caption"><span>拖动圆形旋钮，或点击任意一侧：</span> <span>它骑的那条线就是分割线</span></p>
      </div>
    </div>`;
  };

  D['multi-select'] = () => `
    <div class="dm"><div class="dm-inner">
      <div class="dm-ms" ${P(1)}>
        <span class="dm-chip" ${P(3)}>设计 ${ic.x}</span>
        <span class="dm-chip">动效 ${ic.x}</span>
        <span class="ph">再加一个标签…</span>
      </div>
      <div class="dm-menu-pop" style="margin-top:6px" ${P(2)}>
        <div class="mi"><span class="dm-check" data-checked="true">${ic.check}</span>设计</div>
        <div class="mi"><span class="dm-check" data-checked="true">${ic.check}</span>动效</div>
        <div class="mi"><span class="dm-check"></span>工程</div>
        <div class="mi"><span class="dm-check"></span>市场</div>
      </div>
      <div style="display:flex;gap:5px;margin-top:7px;align-items:stretch" ${P(4)}>
        <div class="dm-menu-pop" style="flex:1;padding:3px;min-width:0"><div class="mi" style="font-size:9px">工程</div><div class="mi" style="font-size:9px">市场</div></div>
        <div style="display:grid;gap:3px;place-content:center;color:var(--muted-fg);font-size:9px" ${P(5)}><span>›</span><span>‹</span></div>
        <div class="dm-menu-pop" style="flex:1;padding:3px;min-width:0"><div class="mi" style="font-size:9px">设计</div><div class="mi" style="font-size:9px">动效</div></div>
      </div>
    </div></div>`;

  D.combobox = () => `
    <div class="dm"><div class="dm-combo">
      <div style="position:relative">
        <input class="dm-input" value="设" ${P(1)}>
      </div>
      <div class="list" ${P(2)}>
        <div class="opt" data-active="true" ${P(3)}>${ic.search} 设计系统<span class="k">↵</span></div>
        <div class="opt" ${P(4)}>${ic.search} 设计稿归档<span style="margin-left:auto;color:var(--blue)">✓</span></div>
        <div class="opt">${ic.search} 设备预览</div>
      </div>
    </div></div>`;

  D['data-table'] = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:6px">
      <table class="dm-table zebra" ${P(1)}>
        <thead><tr><th>名称 <span class="sort" ${P(3)}>↑</span></th><th>状态</th><th>更新</th></tr></thead>
        <tbody ${P(5)}>
          <tr><td>设计规范</td><td><span class="dm-badge green">已发布</span></td><td>2 天前</td></tr>
          <tr aria-selected="true" ${P(4)}><td>组件清单</td><td><span class="dm-badge gray">草稿</span></td><td>5 天前</td></tr>
          <tr><td>图标库</td><td><span class="dm-badge green">已发布</span></td><td>1 周前</td></tr>
        </tbody>
      </table>
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:9px;color:var(--muted-fg)" ${P(2)}>
        <span>共 24 条</span><span>第 1 / 3 页</span>
      </div>
    </div></div>`;

  D['account-menu'] = () => `
    <div class="dm"><div class="dm-acc-menu">
      <div style="display:flex;align-items:center;gap:6px">
        <span style="font-size:10px;color:var(--muted-fg)">你好，林墨</span>
        <span class="dm-presence-avatar" ${P(1)}>${av('LM', '#6b8afd')}<span class="sd" style="background:#34c759"></span></span>
      </div>
      <div class="dm-menu-pop" ${P(2)}>
        <div class="hd" ${P(3)}><div class="n">林墨</div><div class="e">lin@example.com</div></div>
        <div class="mi">个人资料</div>
        <div class="mi">偏好设置</div>
        <div class="sep"></div>
        <div class="mi danger">退出登录</div>
      </div>
    </div></div>`;

  D['floating-pill-bar'] = () => `
    <div class="dm"><div style="position:relative;width:100%;max-width:210px;height:104px;border-radius:8px;overflow:hidden;border:1px solid var(--border);background:var(--card)">
      <div style="padding:9px;display:grid;gap:6px" ${P(2)}>
        <span style="height:6px;width:62%;border-radius:3px;background:var(--fg);opacity:.85"></span>
        <span style="height:5px;width:88%;border-radius:3px;background:var(--muted)"></span>
        <span style="height:5px;width:74%;border-radius:3px;background:var(--muted)"></span>
        <span style="height:5px;width:82%;border-radius:3px;background:var(--muted)"></span>
        <span style="height:5px;width:56%;border-radius:3px;background:var(--muted)"></span>
      </div>
      <div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;align-items:center;gap:6px">
        <div class="dm-pillbar" ${P(1)}><span class="pb on">首页</span><span class="pb">作品</span><span class="pb">关于</span><span class="pb">联系</span></div>
        <span style="display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--card);border:1px solid var(--border);box-shadow:var(--shadow-sm);font-size:8px;color:var(--muted-fg)" ${P(3)}>«</span>
      </div>
    </div></div>`;

  D['scroll-edge-fade'] = () => `
    <div class="dm"><div class="dm-fade">
      <div class="list" ${P(1)}>
        ${['收件箱', '已加星标', '草稿', '已发送', '垃圾箱', '归档', '稍后处理'].map((t, i) => `<div class="row" ${i === 0 ? P(1) : ''}><span class="sq"></span>${t}<span style="margin-left:auto;font-size:8px;color:var(--muted-fg)">${i + 2}</span></div>`).join('')}
      </div>
      <div class="list" style="-webkit-mask-image:none;mask-image:none;box-shadow:inset 0 8px 8px -8px rgba(0,0,0,.35),inset 0 -8px 8px -8px rgba(0,0,0,.35);margin-top:6px;max-height:52px" ${P(2)}>
        ${['收件箱', '已加星标', '草稿'].map((t) => `<div class="row"><span class="sq"></span>${t}</div>`).join('')}
      </div>
    </div></div>`;

  D['bento-grid'] = () => `
    <div class="dm"><div class="dm-bento" ${P(1)}>
      ${Array.from({ length: 7 }, (_, i) => `<div ${i === 0 ? P(2) : ''}></div>`).join('')}
    </div></div>`;

  D.masonry = () => `
    <div class="dm"><div class="dm-masonry" ${P(1)}>
      <div class="col">${[42, 26, 34].map((h) => `<div class="tile" style="height:${h}px"></div>`).join('')}</div>
      <div class="col">${[26, 38, 30].map((h) => `<div class="tile" style="height:${h}px"></div>`).join('')}</div>
      <div class="col">${[34, 24, 40].map((h) => `<div class="tile" style="height:${h}px"></div>`).join('')}</div>
    </div></div>`;

  D['cascading-menus'] = () => `
    <div class="dm"><div class="dm-casc" ${P(4)}>
      <div class="m" ${P(1)}>
        <div class="mi on">文件<span class="ar">›</span></div>
        <div class="mi">编辑</div>
        <div class="mi">视图<span class="ar">›</span></div>
      </div>
      <div class="m" ${P(2)}>
        <div class="mi">新建<span class="ar">›</span></div>
        <div class="mi" style="background:var(--muted)">打开最近<span class="ar">›</span></div>
        <div class="mi">保存</div>
      </div>
      <div class="m" ${P(3)}>
        <div class="mi" style="color:var(--muted-fg)" ${P(5)}>‹ 返回</div>
        <div class="mi">昨天的文件</div>
        <div class="mi">设计稿.svg</div>
        <div class="mi">笔记.md</div>
      </div>
    </div></div>`;

  D['header-navbar'] = () => `
    <div class="dm"><div class="dm-header">
      <div class="top" ${P(1)}>
        <span class="dm-avatar" style="width:14px;height:14px;border-radius:4px;background:var(--blue);font-size:6px">N</span>
        <span style="font-size:9.5px;font-weight:600">NameThat</span>
        <span style="margin-left:auto;display:flex;gap:4px;color:var(--muted-fg)">${ic.search}${ic.bell}</span>
      </div>
      <div class="navrow" ${P(2)}>
        <span style="color:var(--fg)" ${P(3)}>产品</span><span>价格</span><span>文档</span><span>博客</span>
      </div>
      <div class="hero-line">
        <div class="l" style="width:70%"></div><div class="l" style="width:52%"></div><div class="l" style="width:38%;height:10px;background:var(--blue-soft)"></div>
      </div>
    </div></div>`;

  // 三段真动效：打字机 / 轮播词 / 文字微光。时长与曲线取自 assets/motion.css
  D['text-animations'] = () => `
    <div class="dm"><div class="dm-ta">
      <div class="ta-line">
        <span class="ta-k">typewriter</span>
        <span class="ta-v"><span class="ta-typed" ${P(1)}>把想法<em>说清楚</em></span><i class="ta-caret"></i></span>
      </div>
      <div class="ta-line">
        <span class="ta-k">rotating</span>
        <span class="ta-v"><span class="ta-rot" ${P(2)}><b>更快</b><b>更清楚</b><b>更稳</b><b>更快</b></span></span>
      </div>
      <div class="ta-line">
        <span class="ta-k">shimmer</span>
        <span class="ta-v"><span class="ta-shine" ${P(3)}>AI 正在思考…</span></span>
      </div>
    </div></div>`;

  D['number-animations'] = () => `
    <div class="dm"><div class="dm-num" style="padding:14px 16px;border:1px solid var(--border);border-radius:9px;background:var(--card)">
      <div class="col"><span class="v">1,306</span><span class="l">count-up</span></div>
      <div class="col" ${P(1)}><span class="v" style="display:flex;gap:1px"><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">1</span><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">3</span><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">0</span></span><span class="l">odometer</span></div>
      <div class="col" ${P(2)}><span class="v" style="font-size:13px">14:05</span><span class="l">flip clock</span></div>
    </div></div>`;

  // 三条曲线、同样 1200ms——数值取自上游 easing 页的内联 style（tools/extract-motion.mjs）
  D.easing = () => `
    <div class="dm"><div class="dm-runs">
      ${[
        ['linear', 'linear', 'M3,21 L21,3'],
        ['ease-out', 'cubic-bezier(0,0,.58,1)', 'M3,21 C7,7 12,4 21,3'],
        ['bezier', 'cubic-bezier(.4,0,.2,1)', 'M3,21 C8,21 16,3 21,3'],
      ]
        .map(
          ([k, curve, d], i) => `
      <div class="dm-run">
        <span class="dm-glyph" ${i === 0 ? P(1) : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
        <span class="dm-k">${k}</span>
        <span class="dm-rail short"><i class="dm-dot" style="animation-timing-function:${curve}"></i></span>
      </div>`
        )
        .join('')}
      <p class="dm-cap">同样 1200ms，曲线不同——下面那条前段像卡住，后段忽然滑出去。</p>
    </div></div>`;

  // 双轨对照：同一终点，ease-out 900ms 硬停 vs 弹簧 1300ms 越过后回弹
  D.spring = () => `
    <div class="dm"><div class="dm-runs">
      <div class="dm-run">
        <span class="dm-k">ease-out</span>
        <span class="dm-rail"><i class="dm-mark" style="left:28px"></i><i class="dm-mark" style="left:156px"></i><i class="dm-dot ease-out"></i></span>
      </div>
      <div class="dm-run">
        <span class="dm-k">spring</span>
        <span class="dm-rail"><i class="dm-mark" style="left:28px"></i><i class="dm-mark" style="left:156px"></i><span class="dm-zone" ${P(1)}></span><i class="dm-dot spring"></i></span>
      </div>
      <p class="dm-cap">同样从左边虚线到右边虚线：上面 900ms 停住，下面 1300ms 冲过终点 15% 再弹回来。</p>
    </div></div>`;

  D.truncation = () => `
    <div class="dm"><div class="dm-trunc">
      <div class="line one" ${P(1)}>这是一段很长的文件名_最终版_v3_真的最终版.sketch</div>
      <div class="line clamp" ${P(2)}>多行截断会把超出指定行数的文字隐藏起来，并在最后一行的末尾自动补上省略号，常用于卡片摘要和列表描述。</div>
      <div class="line" ${P(3)}>中间省略：报告…终稿.pdf</div>
      <div class="line" style="-webkit-mask-image:linear-gradient(90deg,#000 62%,transparent);mask-image:linear-gradient(90deg,#000 62%,transparent)" ${P(4)}>渐隐截断不在末尾画省略号，而是让文字淡出</div>
    </div></div>`;

  D.divider = () => `
    <div class="dm"><div class="dm-div">
      <div class="with-label" ${P(1)}><span class="hr"></span>或<span class="hr"></span></div>
      <div class="hr" ${P(2)}></div>
      <div style="display:flex;gap:8px;align-items:center;font-size:9.5px;color:var(--muted-fg)"><span>上一页</span><span style="height:12px;width:1px;background:var(--border)" ${P(3)}></span><span>下一页</span></div>
      <div class="dm-menu-pop" style="width:100%;max-width:190px">
        <div class="mi">拷贝</div>
        <div class="mi">粘贴</div>
        <div class="sep" ${P(4)}></div>
        <div class="mi">全选</div>
      </div>
    </div></div>`;

  D.lightbox = () => `
    <div class="dm-lightbox">
      <div class="thumb"></div>
      <div class="bk"><div class="big"></div></div>
    </div>`;

  D['product-tour'] = () => `
    <div class="dm-tour">
      <div class="dm-card" style="width:70%;padding:10px;display:flex;gap:6px;align-items:center">
        <span class="sq" style="width:14px;height:14px"></span>
        <span class="bar w40" style="height:5px"></span>
      </div>
      <span class="dm-beacon" ${P(4)} style="top:31%;left:58%"></span>
      <div class="dm-tour-tip" style="position:absolute;top:22%;left:54%;z-index:3" ${P(2)}>
        <div class="tip">点这里新建第一个项目<span class="dm-stepnum" ${P(3)}>1 / 3</span></div>
      </div>
      <div class="dim" style="pointer-events:none" ${P(1)}></div>
    </div>`;

  D['sign-in-form'] = () => `
    <div class="dm"><div class="dm-signin">
      <div class="t">登录 NameThat</div>
      <input class="dm-input" placeholder="邮箱">
      <div style="position:relative" ${P(3)}>
        <input class="dm-input" type="password" value="••••••••">
        <span style="position:absolute;right:7px;top:6px;font-size:9px;color:var(--muted-fg)">显示</span>
      </div>
      <button class="dm-btn primary" style="height:26px">继续</button>
      <div class="or" ${P(2)}><span class="hr"></span>或<span class="hr"></span></div>
      <div class="dm-oauth" ${P(1)}><span class="b">Google</span><span class="b">Apple</span></div>
    </div></div>`;

  D['selection-toolbar'] = () => `
    <div class="dm"><div class="sel-wrap">
      <div class="sel-col">
        <div class="sel-card" data-act="bubblecard">
          <p class="sel-para">本季营收增长<span class="sel-hit is-bold" data-sel>快于预期</span>，主要来自续费与新客户。</p>
          <div class="sel-bubble" role="toolbar" aria-label="格式">
            <button type="button" aria-label="加粗" aria-pressed="true" data-act="bold" ${P(1)}>B</button>
            <button type="button" aria-label="斜体" aria-pressed="false" data-act="italic">I</button>
            <span class="sep"></span>
            <button type="button" aria-label="插入链接" aria-pressed="false">链</button>
          </div>
        </div>
        <span class="sel-cap">bubble menu</span>
      </div>
      <div class="sel-col">
        <div class="sel-card" data-act="rowcard">
          <div class="sel-row" role="checkbox" aria-checked="true" tabindex="0" data-act="rowsel"><i></i>Q3 报告.pdf</div>
          <div class="sel-row" role="checkbox" aria-checked="true" tabindex="0" data-act="rowsel"><i></i>上线计划.docx</div>
          <div class="sel-row" role="checkbox" aria-checked="false" tabindex="0" data-act="rowsel"><i></i>团队合影.png</div>
          <div class="sel-bulk" role="toolbar" aria-label="批量操作" data-bulk>
            <span class="cnt" ${P(2)}>已选 <b data-cnt>2</b> 项</span>
            <span class="div"></span>
            <button type="button">移动</button>
            <button type="button">删除</button>
            <span class="div"></span>
            <button type="button" class="x" aria-label="清空选择" data-act="clearsel" ${P(3)}>✕</button>
          </div>
        </div>
        <span class="sel-cap">bulk action bar</span>
      </div>
      <p class="sel-tip">选中文字 → 上方浮出气泡菜单<br>勾选行 → 下方浮出批量操作条，清零即消失</p>
    </div></div>`;

  D['hover-effects'] = () => `
    <div class="dm"><div class="dm-hover">
      <div class="h" ${P(1)}>高亮</div>
      <div class="h" ${P(2)}>抬起</div>
      <div class="h spot" ${P(3)}>聚光</div>
    </div></div>`;

  D['scrollspy'] = () => `
    <div class="dm"><div class="dm-spy">
      <div class="body">
        <div style="font-size:9.5px;font-weight:600" ${P(3)}>安装</div>
        <div class="l" style="width:92%"></div><div class="l" style="width:74%"></div>
        <div style="font-size:9.5px;font-weight:600;margin-top:4px">配置</div>
        <div class="l" style="width:86%"></div><div class="l" style="width:60%"></div>
      </div>
      <div class="idx" ${P(1)}>
        <span class="it on" ${P(2)}>安装</span><span class="it">配置</span><span class="it">使用</span><span class="it">FAQ</span>
      </div>
    </div></div>`;

  D['hamburger-menu'] = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:8px">
      <div class="dm-card" style="padding:7px 9px;display:flex;align-items:center;gap:7px">
        <span style="display:grid;gap:3px" ${P(1)}>${'<i style="display:block;width:12px;height:1.5px;background:var(--fg);border-radius:1px"></i>'.repeat(3)}</span>
        <span style="font-size:9.5px;font-weight:600">菜单</span>
      </div>
      <div class="dm-card" style="padding:7px;display:grid;gap:5px" ${P(2)}>
        <div class="mi" style="font-size:9.5px;padding:3px 5px;border-radius:4px;background:var(--muted)">首页</div>
        <div class="mi" style="font-size:9.5px;padding:3px 5px">产品</div>
        <div class="mi" style="font-size:9.5px;padding:3px 5px">价格</div>
      </div>
    </div></div>`;

  D.carousel = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:8px">
      <div style="display:flex;align-items:center;gap:6px">
        <span style="color:var(--muted-fg)" ${P(2)}>‹</span>
        <div style="flex:1;display:flex;gap:5px;overflow:hidden" ${P(1)}>
          <div style="flex:0 0 62%;aspect-ratio:16/9;border-radius:6px;background:linear-gradient(135deg,#7aa8ff,#b58cff)"></div>
          <div style="flex:0 0 62%;aspect-ratio:16/9;border-radius:6px;background:var(--muted);border:1px solid var(--border)"></div>
        </div>
        <span style="color:var(--muted-fg)" ${P(2)}>›</span>
      </div>
      <div style="display:flex;gap:4px;justify-content:center" ${P(3)}>
        <span style="width:5px;height:5px;border-radius:50%;background:var(--fg)"></span>
        <span style="width:5px;height:5px;border-radius:50%;background:var(--border-strong)"></span>
        <span style="width:5px;height:5px;border-radius:50%;background:var(--border-strong)"></span>
      </div>
    </div></div>`;

  D['dialog-drawer-sheet'] = () => `
    <div class="dm" style="position:relative">
      <div class="dm-card" style="width:72%;padding:10px;display:grid;gap:6px;opacity:.55">
        <span class="bar w40" style="height:6px"></span><span class="bar" style="height:6px"></span><span class="bar w60" style="height:6px"></span>
      </div>
      <div style="position:absolute;inset:0;background:rgba(10,12,16,.3);border-radius:6px" ${P(2)}></div>
      <div class="dm-card" style="position:absolute;left:10%;right:10%;bottom:0;padding:11px;display:grid;gap:7px;border-radius:9px 9px 0 0" ${P(1)}>
        <div style="width:26px;height:3px;border-radius:2px;background:var(--border-strong);margin:0 auto 1px"></div>
        <div style="font-size:10px;font-weight:600">筛选</div>
        <div style="height:5px;border-radius:3px;background:var(--border-strong);width:100%"></div>
        <div style="height:5px;border-radius:3px;background:var(--border-strong);width:62%"></div>
        <div style="display:flex;gap:5px;justify-content:flex-end;margin-top:2px"><button class="dm-btn sm">取消</button><button class="dm-btn sm primary">应用</button></div>
      </div>
    </div>`;

  D['popover-dropdown-tooltip'] = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div style="position:relative">
        <button class="dm-btn sm" ${P(1)}>分享</button>
        <div class="dm-menu-pop" style="position:absolute;left:50%;top:calc(100% + 5px);transform:translateX(-50%);z-index:2" ${P(2)}>
          <div class="mi">复制链接</div><div class="mi">邮件发送</div>
        </div>
      </div>
      <div style="font-size:9px;padding:3px 6px;border-radius:4px;background:#1d1e21;color:#fff" ${P(3)}>3 条未读</div>
    </div></div>`;

  D['sticky-fixed'] = () => `
    <div class="dm"><div class="dm-scrollbox">
      <div class="pin" ${P(1)}>吸顶标题 · position: sticky</div>
      <div class="body">${Array.from({ length: 8 }, (_, i) => `<div class="l" style="width:${90 - i * 6}%"></div>`).join('')}</div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:12px;background:var(--card);border-top:1px solid var(--border);display:grid;place-items:center;font-size:7.5px;color:var(--muted-fg)" ${P(2)}>position: fixed</div>
    </div></div>`;

  D['scroll-effects'] = () => `
    <div class="dm"><div class="dm-motion">
      <div style="height:16px;border-radius:5px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;padding:0 5px;font-size:8px;color:var(--muted-fg);transform:translateY(-4px)" ${P(3)}>自动收起头部 ⟨</div>
      <div class="track" style="height:34px;border-radius:6px" ${P(1)}><span class="ball" style="width:100%;height:100%;border-radius:6px;background:linear-gradient(120deg,var(--blue-soft),transparent);transform:none"></span></div>
      <div style="display:flex;gap:5px" ${P(2)}>
        <span style="flex:1;height:16px;border-radius:4px;background:var(--muted)"></span>
        <span style="flex:1;height:22px;border-radius:4px;background:var(--muted)"></span>
        <span style="flex:1;height:12px;border-radius:4px;background:var(--muted)"></span>
      </div>
    </div></div>`;

  D.parallax = () => `
    <div class="dm"><div class="dm-parallax">
      <div class="l1" ${P(1)}></div>
      <div class="l2"></div>
      <div class="l3" ${P(2)}></div>
    </div></div>`;

  D['pie-donut-chart'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--blue) 0 42%,#0d9488 42% 68%,#d97706 68% 86%,var(--border-strong) 86% 100%)" ${P(1)}></div>
        <div style="position:relative;width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--blue) 0 42%,#0d9488 42% 68%,#d97706 68% 86%,var(--border-strong) 86% 100%)" ${P(2)}>
          <span style="position:absolute;inset:12px;border-radius:50%;background:var(--demo-bg)"></span>
          <span style="position:absolute;inset:0;display:grid;place-items:center;font-size:8.5px;font-weight:600">100%</span>
        </div>
        <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--blue) 0 40%,var(--demo-bg) 40% 42.5%,#0d9488 42.5% 66%,var(--demo-bg) 66% 68.5%,#d97706 68.5% 84%,var(--demo-bg) 84% 86.5%,var(--border-strong) 86.5% 100%)" ${P(3)}></div>
      </div>
      <div style="display:flex;gap:10px;font-size:8.5px;color:var(--muted-fg)" ${P(4)}>
        <span style="display:flex;align-items:center;gap:4px"><i style="width:6px;height:6px;border-radius:2px;background:var(--blue)"></i>设计 42%</span>
        <span style="display:flex;align-items:center;gap:4px"><i style="width:6px;height:6px;border-radius:2px;background:#0d9488"></i>工程 26%</span>
        <span style="display:flex;align-items:center;gap:4px"><i style="width:6px;height:6px;border-radius:2px;background:#d97706"></i>市场 18%</span>
      </div>
    </div></div>`;

  D['resize-handle'] = () => `
    <div class="dm"><div class="dm-input" style="max-width:190px;height:54px;position:relative;padding:6px 8px;font-size:9.5px;color:var(--muted-fg)">
      可拖动的小三角<br>就在右下角
      <span style="position:absolute;right:2px;bottom:2px;display:grid;gap:1px;transform:rotate(-45deg)" ${P(1)}>
        ${'<i style="display:block;width:7px;height:1px;background:var(--muted-fg);opacity:.6"></i>'.repeat(3)}
      </span>
    </div></div>`;

  D['focus-ring-web'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <button class="dm-btn" style="outline:2px solid var(--blue);outline-offset:2px" ${P(1)}>键盘聚焦</button>
      <button class="dm-btn" style="outline:2px solid var(--blue);outline-offset:0" ${P(2)}>无偏移 · 贴住边框</button>
      <button class="dm-btn">鼠标点击（无描边）</button>
    </div></div>`;

  D['alert-callout-banner'] = () => `
    <div class="dm"><div style="display:grid;gap:6px;width:100%;max-width:230px">
      <div style="border:1px solid rgba(217,119,6,.35);background:rgba(217,119,6,.1);border-radius:6px;padding:6px 8px;font-size:9.5px" ${P(1)}>⚠️ 该环境仅用于测试</div>
      <div style="border-left:3px solid var(--blue);background:var(--blue-soft);border-radius:4px;padding:6px 8px;font-size:9.5px" ${P(2)}>提示：可以用 ⌘K 打开命令面板。</div>
      <div style="border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:9.5px;display:flex;align-items:center;gap:5px" ${P(3)}>试用期还剩 3 天 <span style="color:var(--blue)" ${P(5)}>立即升级</span><span style="margin-left:auto;color:var(--muted-fg);cursor:pointer" ${P(4)}>✕</span></div>
    </div></div>`;

  D['scroll-view'] = () => `
    <div class="dm"><div class="dm-scrollbox" ${P(1)}>
      <div class="body">${Array.from({ length: 9 }, (_, i) => `<div class="l" style="width:${88 - i * 5}%"></div>`).join('')}</div>
      <div style="position:absolute;right:2px;top:2px;bottom:2px;width:5px;border-radius:3px;background:rgba(0,0,0,.12)" ${P(3)}><span style="display:block;height:40%;border-radius:3px;background:rgba(0,0,0,.3)" ${P(2)}></span></div>
      <div class="dm-mono" style="font-size:8px;color:var(--muted-fg);text-align:center;margin-top:2px" ${P(4)}>overlay · 不占布局</div>
    </div></div>`;

  D['search-field'] = () => `
    <div class="dm"><div style="width:100%;max-width:200px;display:grid;gap:8px">
      <div class="dm-input" style="display:flex;align-items:center;gap:6px;border-radius:999px;padding:0 9px" ${P(1)}>
        <span ${P(1)}>${ic.search}</span><span style="font-size:9.5px;color:var(--muted-fg);flex:1">搜索</span><span style="font-size:9px;color:var(--muted-fg)" ${P(2)}>✕</span>
      </div>
      <div class="dm-menu-pop" ${P(3)}>
        <div class="hd" style="font-size:8px;color:var(--muted-fg);padding:2px 6px 4px">最近搜索</div>
        <div class="mi">设计规范</div><div class="mi">图标</div>
      </div>
    </div></div>`;

  D.toolbar = () => `
    <div class="dm"><div style="display:grid;gap:9px;width:100%;max-width:220px">
      <div class="dm-win">
        <div class="tb" ${P(1)}>
          <span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span>
          <span class="ttl">项目</span>
        </div>
        <div class="dm-toolbar" style="border-radius:0;border:0;border-bottom:1px solid var(--border)" ${P(2)}>
          <span class="tb-btn on">${ic.folder}</span><span class="tb-btn">${ic.image}</span>
          <span class="grow"></span><span class="tb-btn">${ic.search}</span><span class="tb-btn" style="font-size:9px;width:auto;padding:0 4px" ${P(3)}>»</span>
        </div>
        <div style="height:1px;background:var(--border)" ${P(4)}></div>
        <div style="padding:8px;display:grid;gap:5px"><span class="ln" style="height:5px;border-radius:3px;background:var(--muted);width:60%"></span><span class="ln" style="height:5px;border-radius:3px;background:var(--muted);width:80%"></span></div>
      </div>
    </div></div>`;

  /* ---------------------------- 通用示意图 ---------------------------- */

  function wire(term) {
    const a = term.anatomy || term.parts || [];
    const labels = a.map((x) => x.name || x.n || '');
    const kind = term.kind || 'panel';
    const L = (i, fb) => labels[i] || fb;
    const all = labels.length ? labels : ['元素'];

    if (kind === 'window') {
      return `<div class="dm"><div class="mac-shell">
        <div class="mac-titlebar" ${P(1)}><span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span><span class="ttl">${L(0, '窗口')}</span></div>
        <div class="mac-body">
          <div class="wire-row" ${P(2)}><span class="sq"></span><span class="bar w40"></span><span style="font-size:8.5px" class="mono">${L(1, '工具栏')}</span></div>
          <div class="wire-block" style="padding:7px;gap:5px">${all.slice(2, 7).map((n, i) => `<div class="wire-row" ${P(i + 3)} style="border:0;background:transparent;padding:2px 0"><span class="bar w25"></span><span style="font-size:8.5px">${n}</span></div>`).join('')}</div>
        </div>
      </div></div>`;
    }
    if (kind === 'menu') {
      return `<div class="dm"><div class="dm-inner">
        <div class="dm-menu-pop" style="min-width:0" ${P(1)}>
          <div class="hd" style="padding-bottom:4px"><div class="n" style="font-size:9.5px">${term.title.split(' ')[0]}</div></div>
          ${all.slice(0, 5).map((n, i) => `<div class="mi" ${P(i + 2)} style="justify-content:space-between;font-size:9px"><span>${n}</span><span style="color:var(--muted-fg);font-size:8px">›</span></div>`).join('')}
        </div>
      </div></div>`;
    }
    if (kind === 'layout') {
      return `<div class="dm"><div class="wire" style="max-width:220px">
        <div class="wire-block">${all.slice(0, 4).map((n, i) => `<div class="wire-row" ${P(i + 1)} style="border:0;background:transparent;padding:1px 0"><span class="sq"></span><span style="font-size:8.5px">${n}</span><span class="bar w25"></span></div>`).join('')}</div>
      </div></div>`;
    }
    if (kind === 'motion') {
      return `<div class="dm"><div class="dm-motion" style="max-width:220px">
        ${all.slice(0, 3).map((n, i) => `<div class="track" ${P(i + 1)}><span class="ball ${['linear', 'ease', 'spring'][i % 3]}"></span></div>`).join('')}
        <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">${all.slice(0, 3).join(' · ') || term.api}</div>
      </div></div>`;
    }
    if (kind === 'text') {
      return `<div class="dm"><div class="dm-type" style="max-width:220px">
        <div class="big" ${P(1)}>${term.titleZh || term.title}</div>
        <div class="small" ${P(2)}>${labels.slice(0, 3).join(' · ')}</div>
        <div class="mono" ${P(3)}>${term.api || ''}</div>
      </div></div>`;
    }
    if (kind === 'table') {
      return `<div class="dm"><div style="width:100%;max-width:230px">
        <table class="dm-table"><tbody>${all.slice(0, 5).map((n, i) => `<tr ${P(i + 1)}><td style="font-size:9px">${n}</td><td style="color:var(--muted-fg)"><span class="bar" style="display:block;height:5px;width:48px"></span></td></tr>`).join('')}</tbody></table>
      </div></div>`;
    }
    if (kind === 'pointer') {
      return `<div class="dm"><div style="display:grid;gap:8px;justify-items:center">
        <div style="font-size:26px;line-height:1" ${P(1)}>${'\\u2196'}</div>
        <div style="display:flex;gap:4px">${all.slice(0, 4).map((n, i) => `<span class="dm-badge gray" ${P(i + 2)}>${n}</span>`).join('')}</div>
      </div></div>`;
    }
    if (kind === 'chart') {
      return `<div class="dm"><div style="display:flex;align-items:flex-end;gap:4px;height:52px">
        ${[40, 68, 52, 84, 60, 92].map((h, i) => `<span ${P(i + 1)} style="width:10px;height:${h}%;border-radius:3px;background:${i === 5 ? 'var(--blue)' : 'var(--border-strong)'}"></span>`).join('')}
      </div></div>`;
    }
    // control / panel 默认
    return `<div class="dm"><div class="wire" style="max-width:220px">
      ${labels.length
        ? all.slice(0, 6).map((n, i) => `<div class="wire-row" ${P(i + 1)}><span class="sq"></span><span style="font-size:8.5px;flex:1">${n}</span>${i === 0 ? '<span class="kbd-ghost"></span>' : ''}</div>`).join('')
        : `<div class="wire-row"><span class="sq"></span><span class="bar w40"></span></div><div class="wire-row"><span class="sq"></span><span class="bar"></span></div>`}
    </div></div>`;
  }

  window.NTUI_DEMOS = {
    render(term, opts) {
      // 上游快照 demo（tools/port-demo.mjs 生成）：详情页优先用它
      const up = window.NTUI_UP && window.NTUI_UP[term.slug];
      if (up && opts && opts.surface === 'detail') return `<div class="ntui-up">${up}</div>`;
      const key = term.slug.split('/')[1];
      const fn = D[key] || (window.NTUI_DEMO_EXTRA || {})[key];
      try {
        return fn ? fn(term) : wire(term);
      } catch (e) {
        return wire(term);
      }
    },
    wire,
    has(slug) {
      return !!D[slug.split('/')[1]];
    },
  };
})();
