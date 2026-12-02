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
  const av = (txt, c) => `<span class="dm-avatar" style="background:${c}">${txt}</span>`;
  const dot = (n) => `<span class="part-tip"><span class="n">${n}</span></span>`;
  const P = (n) => `data-part="${n}"`;

  /* ---------------------------- 定制 demo ---------------------------- */

  D.toast = () => `
    <div class="dm dm-toast-stage">
      <div class="dm-inner" style="display:grid;gap:7px;justify-items:start" ${P(1)}>
        <div style="font-size:10.5px;color:var(--muted-fg)">编辑已保存</div>
        <button class="dm-btn" data-act="toast">保存更改</button>
      </div>
      <div class="dm-toast-stack" data-toast-slot ${P(1)}></div>
    </div>`;

  D.tabs = () => `
    <div class="dm"><div class="dm-inner dm-tabs">
      <div class="dm-tablist" ${P(1)}>
        <button class="dm-tab" data-act="tab" data-i="0" aria-selected="true">概览</button>
        <button class="dm-tab" data-act="tab" data-i="1" aria-selected="false">活动</button>
        <button class="dm-tab" data-act="tab" data-i="2" aria-selected="false">设置</button>
      </div>
      <div class="dm-tabpanel" ${P(2)}>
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
          <button class="dm-acc-head" data-act="acc">${t}${ic.chev}</button>
          <div class="dm-acc-body">${b}</div>
        </div>`
        )
        .join('')}
    </div></div>`;

  D['switch-checkbox-radio'] = () => `
    <div class="dm"><div class="dm-inner dm-switch-set">
      <div class="dm-switch-row" ${P(1)}>
        <button class="dm-switch" role="switch" aria-checked="true" data-act="switch"></button>
        <span>自动保存</span>
      </div>
      <div class="dm-switch-row" ${P(2)}>
        <span class="dm-check" data-checked="true" data-act="check">${ic.check}</span>
        <span>同时同步到云端</span>
      </div>
      <div class="dm-switch-row" style="gap:8px" ${P(3)}>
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
        <button data-act="seg" aria-pressed="true">天</button>
        <button data-act="seg" aria-pressed="false">周</button>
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
            <span class="b" data-act="step" data-dir="1" style="border-bottom:1px solid var(--border)">▲</span>
            <span class="b" data-act="step" data-dir="-1">▼</span>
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
        <div class="track"><div class="fill"></div><div class="knob"></div></div>
      </div>
    </div></div>`;

  D['progress-indicators'] = () => `
    <div class="dm"><div class="dm-inner dm-prog">
      <div style="display:flex;align-items:center;gap:14px" ${P(2)}>
        <div class="dm-spinner"></div>
        <div class="dm-ring"><span>66%</span></div>
      </div>
      <div class="dm-bar" ${P(3)}><i></i></div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)" ${P(1)}>加载中 · 3 / 5 已完成</div>
    </div></div>`;

  D['skeleton-spinner'] = () => `
    <div class="dm"><div class="dm-inner">
      <div class="dm-skel" ${P(1)}>
        <div class="row"><div class="ava shimmer"></div><div style="flex:1;display:grid;gap:4px"><div class="blk shimmer" style="width:55%"></div><div class="blk shimmer" style="width:35%;height:6px"></div></div></div>
        <div class="blk shimmer" style="width:100%"></div>
        <div class="blk shimmer" style="width:86%"></div>
        <div class="blk shimmer" style="width:64%"></div>
      </div>
      <div style="display:flex;justify-content:center;margin-top:12px" ${P(2)}><div class="dm-spinner"></div></div>
    </div></div>`;

  D['avatar-group'] = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div class="dm-avatars" ${P(1)}>
        ${av('LM', '#6b8afd')}${av('ZQ', '#e0739b')}${av('HW', '#3aa981')}${av('CY', '#c98d3e')}
        <span class="more">+7</span>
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
        <span class="crumb">项目</span><span class="sep">/</span>
        <span class="crumb">视觉词典</span><span class="sep">/</span>
        <span class="cur">面包屑导航</span>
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
        <div class="dm-step done"><span class="b">${ic.check}</span><span class="l">购物车</span></div>
        <div class="dm-step-line"></div>
        <div class="dm-step cur" ${P(2)}><span class="b">2</span><span class="l">收货信息</span></div>
        <div class="dm-step-line"></div>
        <div class="dm-step"><span class="b">3</span><span class="l">支付</span></div>
      </div>
      <div style="display:grid;gap:6px;margin-top:16px">
        <div class="dm-input" style="display:flex;align-items:center;color:var(--muted-fg)">北京市朝阳区…</div>
        <div class="dm-input" style="display:flex;align-items:center;color:var(--muted-fg)">138 0000 0000</div>
      </div>
    </div></div>`;

  D.pagination = () => `
    <div class="dm"><div style="display:grid;gap:12px;justify-items:center">
      <div class="dm-pager" ${P(1)}>
        <button>‹</button><button>1</button><button aria-current="page">2</button><button>3</button>
        <span class="dots">…</span><button>24</button><button>›</button>
      </div>
      <div class="dm-pager" ${P(2)}>
        <span class="dm-dot" style="background:var(--fg);width:5px;height:5px"></span>
        <span class="dm-dot" style="width:5px;height:5px"></span>
        <span class="dm-dot" style="width:5px;height:5px"></span>
      </div>
    </div></div>`;

  D['otp-input'] = () => `
    <div class="dm"><div style="display:grid;gap:10px;justify-items:center">
      <div style="font-size:10.5px;color:var(--muted-fg)">输入 6 位验证码</div>
      <div class="dm-otp" data-act="otp" ${P(1)}>
        ${['4', '8', '2', '', '', ''].map((v) => `<input inputmode="numeric" maxlength="1" value="${v}">`).join('')}
      </div>
      <button class="dm-btn primary sm">验证</button>
    </div></div>`;

  D['chat-bubble'] = () => `
    <div class="dm"><div class="dm-inner dm-chat">
      <div class="dm-bubble" ${P(1)}>这版按钮的圆角是不是有点大？</div>
      <div class="dm-bubble me" ${P(2)}>改成 8px 了，你看下新的截图</div>
      <div class="dm-bubble">好多了 👍</div>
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
        <div class="dm-tl-item" ${i === 0 ? P(1) : ''}>
          <div class="dm-tl-dot ${fill ? 'fill' : ''}"></div>
          <div><div class="dm-tl-t">${t}</div><div class="dm-tl-x">${x}</div></div>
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
        <div class="dm-presence-row" ${i === 0 ? P(1) : ''}>
          <span class="dm-presence-avatar">${av(t, c)}<span class="sd" style="background:${d}"></span></span>
          <span>${t}</span><span style="margin-left:auto;color:var(--muted-fg);font-size:9.5px">${l}</span>
        </div>`
        )
        .join('')}
    </div></div>`;

  D['empty-state'] = () => `
    <div class="dm"><div class="dm-empty">
      <div class="art" ${P(1)}>${ic.folder}</div>
      <div class="t" ${P(2)}>还没有项目</div>
      <div class="s" ${P(3)}>新建一个项目，或者在设置里导入已有的文件夹。</div>
      <button class="dm-btn primary sm" ${P(4)}>新建项目</button>
    </div></div>`;

  D['form-field'] = () => `
    <div class="dm"><div class="dm-inner dm-form">
      <label class="dm-label" ${P(1)}>邮箱地址</label>
      <input class="dm-input" value="hi@example" ${P(2)}>
      <div class="dm-err" ${P(3)}>请输入完整的邮箱地址</div>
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
          <span class="dm-radio"></span>
          <span><span class="t">${t}</span><br><span class="s">${s}</span></span>
        </div>`
        )
        .join('')}
    </div></div>`;

  D.alert = () => `
    <div class="dm"><div class="dm-alert" ${P(1)}>
      <div class="ic" ${P(1)}>${ic.image}<span class="warn">!</span></div>
      <div class="m" ${P(2)}>要删除「设计稿.sketch」吗？</div>
      <div class="i" ${P(3)}>此操作无法撤销，文件会从所有设备中移除。</div>
      <div class="btns" ${P(5)}>
        <button class="dm-btn sm">取消</button>
        <button class="dm-btn sm blue">删除</button>
      </div>
    </div></div>`;

  D['command-palette'] = () => `
    <div class="dm"><div class="dm-pal">
      <div class="q" ${P(1)}>${ic.search} 搜索命令… <span style="margin-left:auto">⌘K</span></div>
      <div class="rows" ${P(2)}>
        <div class="r" data-active="true">${ic.doc} 新建文件<span style="margin-left:auto" class="dm-mono">⌘N</span></div>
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
        <span class="ti on"><span class="shape"></span>首页</span>
        <span class="ti"><span class="shape"></span>搜索</span>
        <span class="ti"><span class="shape"></span>消息</span>
        <span class="ti"><span class="shape"></span>我的</span>
      </div>
    </div></div>`;

  D['three-dots'] = () => `
    <div class="dm"><div class="dm-inner dm-dots-set">
      <div class="dm-dots-row" ${P(1)}><span class="dm-dots-btn">${'<i></i>'.repeat(3)}</span>横向 · 更多操作</div>
      <div class="dm-dots-row" ${P(2)}><span class="dm-dots-btn col">${'<i></i>'.repeat(3)}</span>纵向 · 菜单</div>
      <div class="dm-dots-row" ${P(3)}><span class="dm-dots-btn col" style="gap:2px"><i style="width:9px;height:1.4px;border-radius:1px"></i><i style="width:9px;height:1.4px;border-radius:1px"></i><i style="width:9px;height:1.4px;border-radius:1px"></i></span>三横线 · 导航</div>
    </div></div>`;

  D.marquee = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:8px">
      <div class="dm-marquee" ${P(1)}>
        <div class="track">
          ${['设计系统', '组件库', '图标', '动效', '无障碍'].map((t) => `<span class="item">${t}</span>`).join('')}
          ${['设计系统', '组件库', '图标', '动效', '无障碍'].map((t) => `<span class="item">${t}</span>`).join('')}
        </div>
      </div>
      <div style="text-align:center;font-size:9px;color:var(--muted-fg)" class="dm-mono">animation: translateX(-50%)</div>
    </div></div>`;

  D.dock = () => `
    <div class="dm"><div style="display:grid;gap:14px;justify-items:center">
      <div class="dm-dock" ${P(1)}>
        <span class="app has-run" style="background:linear-gradient(160deg,#8ab4ff,#3b6ff5)"></span>
        <span class="app has-run" style="background:linear-gradient(160deg,#ffd58a,#ff9f43)"></span>
        <span class="app" style="background:linear-gradient(160deg,#b7f0c4,#34c759)"></span>
        <span class="app has-run" style="background:linear-gradient(160deg,#e3b8ff,#9b51e0)"></span>
        <span class="sep"></span>
        <span class="app" style="background:linear-gradient(160deg,#dfe4ea,#aab2bd);display:grid;place-items:center;color:#4a5563">${ic.folder}</span>
        <span class="app" style="background:linear-gradient(160deg,#ff9aa2,#e40014)"></span>
      </div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">NSDockTile</div>
    </div></div>`;

  D['menu-bar'] = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:10px">
      <div class="dm-menubar" ${P(1)}>
        <span class="app-name"></span>
        <span>文件</span><span>编辑</span><span>显示</span><span>窗口</span><span>帮助</span>
        <span class="right" ${P(2)}>${ic.bell}<span class="glyph"></span><span style="font-size:8.5px">周二 14:05</span></span>
      </div>
      <div class="dm-menu-pop" style="align-self:start;margin-left:22px" ${P(3)}>
        <div class="mi">关于本机</div>
        <div class="sep"></div>
        <div class="mi">系统设置…</div>
        <div class="mi">App Store…</div>
        <div class="sep"></div>
        <div class="mi">睡眠</div>
      </div>
    </div></div>`;

  D.window = () => `
    <div class="dm"><div class="dm-win" ${P(1)}>
      <div class="tb" ${P(2)}>
        <span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span>
        <span class="ttl">项目</span>
        <span style="display:flex;gap:3px">${ic.plus}</span>
      </div>
      <div class="bd">
        <div class="sidebar" ${P(3)}>
          <div class="row on" style="width:80%"></div><div class="row" style="width:64%"></div><div class="row" style="width:72%"></div><div class="row" style="width:52%"></div>
        </div>
        <div class="content">
          <div class="ln" style="width:70%"></div><div class="ln" style="width:90%"></div><div class="ln" style="width:56%"></div>
        </div>
      </div>
    </div></div>`;

  D.sidebar = () => `
    <div class="dm"><div style="width:100%;max-width:180px;display:grid;gap:8px">
      <div class="dm-sb" ${P(1)}>
        <div class="grp">收藏</div>
        <div class="it on"><span class="ico"></span>所有项目</div>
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
          <span class="mac-light r" ${P(1)}></span><span class="mac-light y" ${P(2)}></span><span class="mac-light g" ${P(3)}></span>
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
      <div class="dm-fab up" ${P(2)}>${ic.up}</div>
    </div>`;

  D['comparison-slider'] = () => `
    <div class="dm"><div style="display:grid;gap:8px;justify-items:center;width:100%">
      <div class="dm-compare" data-act="compare" ${P(1)}>
        <div class="side before">修改前</div>
        <div class="side after">修改后</div>
        <div class="handle" ${P(2)}></div>
      </div>
      <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">左右拖动</div>
    </div></div>`;

  D['multi-select'] = () => `
    <div class="dm"><div class="dm-inner">
      <div class="dm-ms" ${P(1)}>
        <span class="dm-chip">设计 ${ic.x}</span>
        <span class="dm-chip">动效 ${ic.x}</span>
        <span class="ph">再加一个标签…</span>
      </div>
      <div class="dm-menu-pop" style="margin-top:6px" ${P(2)}>
        <div class="mi"><span class="dm-check" data-checked="true">${ic.check}</span>设计</div>
        <div class="mi"><span class="dm-check" data-checked="true">${ic.check}</span>动效</div>
        <div class="mi"><span class="dm-check"></span>工程</div>
        <div class="mi"><span class="dm-check"></span>市场</div>
      </div>
    </div></div>`;

  D.combobox = () => `
    <div class="dm"><div class="dm-combo">
      <div style="position:relative">
        <input class="dm-input" value="设" ${P(1)}>
      </div>
      <div class="list" ${P(2)}>
        <div class="opt" data-active="true">${ic.search} 设计系统<span class="k">↵</span></div>
        <div class="opt">${ic.search} 设计稿归档</div>
        <div class="opt">${ic.search} 设备预览</div>
      </div>
    </div></div>`;

  D['data-table'] = () => `
    <div class="dm"><div style="width:100%;display:grid;gap:6px">
      <table class="dm-table" ${P(1)}>
        <thead><tr><th>名称 <span class="sort">↑</span></th><th>状态</th><th>更新</th></tr></thead>
        <tbody>
          <tr><td>设计规范</td><td><span class="dm-badge green">已发布</span></td><td>2 天前</td></tr>
          <tr><td>组件清单</td><td><span class="dm-badge gray">草稿</span></td><td>5 天前</td></tr>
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
        <div class="hd"><div class="n">林墨</div><div class="e">lin@example.com</div></div>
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
      <div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%)">
        <div class="dm-pillbar" ${P(1)}><span class="pb on">首页</span><span class="pb">作品</span><span class="pb">关于</span><span class="pb">联系</span></div>
      </div>
    </div></div>`;

  D['scroll-edge-fade'] = () => `
    <div class="dm"><div class="dm-fade">
      <div class="list" ${P(1)}>
        ${['收件箱', '已加星标', '草稿', '已发送', '垃圾箱', '归档', '稍后处理'].map((t, i) => `<div class="row" ${i === 0 ? P(1) : ''}><span class="sq"></span>${t}<span style="margin-left:auto;font-size:8px;color:var(--muted-fg)">${i + 2}</span></div>`).join('')}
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
    <div class="dm"><div class="dm-casc">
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
        <span style="color:var(--fg)">产品</span><span>价格</span><span>文档</span><span>博客</span>
      </div>
      <div class="hero-line">
        <div class="l" style="width:70%"></div><div class="l" style="width:52%"></div><div class="l" style="width:38%;height:10px;background:var(--blue-soft)"></div>
      </div>
    </div></div>`;

  D['text-animations'] = () => `
    <div class="dm"><div class="dm-inner dm-type" style="justify-items:center;text-align:center">
      <div class="big" ${P(1)}>把想法<em style="color:var(--blue);font-style:normal">说清楚</em></div>
      <div class="small" ${P(2)}>打字机、轮播词、AI 思考时的微光</div>
      <div class="mono" ${P(3)}>background-clip: text</div>
    </div></div>`;

  D['number-animations'] = () => `
    <div class="dm"><div class="dm-num" style="padding:14px 16px;border:1px solid var(--border);border-radius:9px;background:var(--card)">
      <div class="col" ${P(1)}><span class="v">1,306</span><span class="l">count-up</span></div>
      <div class="col" ${P(2)}><span class="v" style="display:flex;gap:1px"><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">1</span><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">3</span><span style="border:1px solid var(--border);border-radius:3px;padding:0 1px">0</span></span><span class="l">odometer</span></div>
      <div class="col" ${P(3)}><span class="v" style="font-size:13px">14:05</span><span class="l">flip clock</span></div>
    </div></div>`;

  D.easing = () => `
    <div class="dm"><div class="dm-motion">
      <div class="track" ${P(1)}><span class="ball linear"></span></div>
      <div class="track" ${P(2)}><span class="ball ease"></span></div>
      <div style="display:flex;justify-content:space-between;font-size:8.5px;color:var(--muted-fg)" class="dm-mono"><span>linear</span><span>cubic-bezier</span></div>
    </div></div>`;

  D.spring = () => `
    <div class="dm"><div class="dm-motion">
      <div class="track" ${P(1)}><span class="ball spring"></span></div>
      <div style="font-size:8.5px;color:var(--muted-fg)" class="dm-mono">stiffness · damping · mass</div>
    </div></div>`;

  D.truncation = () => `
    <div class="dm"><div class="dm-trunc">
      <div class="line one" ${P(1)}>这是一段很长的文件名_最终版_v3_真的最终版.sketch</div>
      <div class="line clamp" ${P(2)}>多行截断会把超出指定行数的文字隐藏起来，并在最后一行的末尾自动补上省略号，常用于卡片摘要和列表描述。</div>
      <div class="line" ${P(3)}>中间省略：报告…终稿.pdf</div>
    </div></div>`;

  D.divider = () => `
    <div class="dm"><div class="dm-div">
      <div class="with-label" ${P(1)}><span class="hr"></span>或<span class="hr"></span></div>
      <div class="hr" ${P(2)}></div>
      <div style="display:flex;gap:8px;align-items:center;font-size:9.5px;color:var(--muted-fg)"><span>上一页</span><span style="height:12px;width:1px;background:var(--border)" ${P(3)}></span><span>下一页</span></div>
    </div></div>`;

  D.lightbox = () => `
    <div class="dm-lightbox">
      <div class="thumb" ${P(1)}></div>
      <div class="bk" ${P(2)}><div class="big" ${P(3)}></div></div>
    </div>`;

  D['product-tour'] = () => `
    <div class="dm-tour">
      <div class="dm-card" style="width:70%;padding:10px;display:flex;gap:6px;align-items:center">
        <span class="sq" style="width:14px;height:14px"></span>
        <span class="bar w40" style="height:5px"></span>
      </div>
      <div class="dm-tour-tip" style="position:absolute;top:22%;left:54%;z-index:3" ${P(2)}>
        <div class="tip">点这里新建第一个项目</div>
      </div>
      <div class="dim" style="pointer-events:none"></div>
    </div>`;

  D['sign-in-form'] = () => `
    <div class="dm"><div class="dm-signin">
      <div class="t" ${P(1)}>登录 NameThat</div>
      <input class="dm-input" placeholder="邮箱" ${P(2)}>
      <div style="position:relative" ${P(3)}>
        <input class="dm-input" type="password" value="••••••••">
        <span style="position:absolute;right:7px;top:6px;font-size:9px;color:var(--muted-fg)">显示</span>
      </div>
      <button class="dm-btn primary" style="height:26px" ${P(4)}>继续</button>
      <div class="or" ${P(5)}><span class="hr"></span>或<span class="hr"></span></div>
      <div class="dm-oauth"><span class="b">Google</span><span class="b">Apple</span></div>
    </div></div>`;

  D['selection-toolbar'] = () => `
    <div class="dm-sel-tb">
      <p class="para" style="margin-top:34px">把这一段文字选中，就会浮出格式按钮：<mark>加粗、斜体、链接</mark>，还有引用与代码。</p>
      <div class="bubble" ${P(1)}><span>B</span><span><i>I</i></span><span>链接</span><span>“”</span></div>
    </div>`;

  D['hover-effects'] = () => `
    <div class="dm"><div class="dm-hover">
      <div class="h" ${P(1)}>高亮</div>
      <div class="h" ${P(2)}>抬起</div>
      <div class="h spot" ${P(3)}>聚光</div>
    </div></div>`;

  D['scrollspy'] = () => `
    <div class="dm"><div class="dm-spy">
      <div class="body">
        <div style="font-size:9.5px;font-weight:600">安装</div>
        <div class="l" style="width:92%"></div><div class="l" style="width:74%"></div>
        <div style="font-size:9.5px;font-weight:600;margin-top:4px">配置</div>
        <div class="l" style="width:86%"></div><div class="l" style="width:60%"></div>
      </div>
      <div class="idx" ${P(1)}>
        <span class="it on">安装</span><span class="it">配置</span><span class="it">使用</span><span class="it">FAQ</span>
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
        <span style="color:var(--muted-fg)">‹</span>
        <div style="flex:1;display:flex;gap:5px;overflow:hidden" ${P(1)}>
          <div style="flex:0 0 62%;aspect-ratio:16/9;border-radius:6px;background:linear-gradient(135deg,#7aa8ff,#b58cff)"></div>
          <div style="flex:0 0 62%;aspect-ratio:16/9;border-radius:6px;background:var(--muted);border:1px solid var(--border)"></div>
        </div>
        <span style="color:var(--muted-fg)">›</span>
      </div>
      <div style="display:flex;gap:4px;justify-content:center" ${P(2)}>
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
      <div style="position:absolute;inset:0;background:rgba(10,12,16,.3);border-radius:6px"></div>
      <div class="dm-card" style="position:absolute;left:10%;right:10%;bottom:0;padding:11px;display:grid;gap:7px;border-radius:9px 9px 0 0" ${P(3)}>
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
    </div></div>`;

  D['scroll-effects'] = () => `
    <div class="dm"><div class="dm-motion">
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
      <div class="l2" ${P(2)}></div>
      <div class="l3" ${P(3)}></div>
    </div></div>`;

  D['pie-donut-chart'] = () => `
    <div class="dm"><div style="display:flex;align-items:center;gap:16px">
      <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--blue) 0 42%,#0d9488 42% 68%,#d97706 68% 86%,var(--border-strong) 86% 100%)" ${P(1)}></div>
      <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--blue) 0 42%,#0d9488 42% 68%,#d97706 68% 86%,var(--border-strong) 86% 100%);position:relative" ${P(2)}>
        <span style="position:absolute;inset:13px;border-radius:50%;background:var(--demo-bg)"></span>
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
      <button class="dm-btn">鼠标点击（无描边）</button>
    </div></div>`;

  D['alert-callout-banner'] = () => `
    <div class="dm"><div style="display:grid;gap:6px;width:100%;max-width:230px">
      <div style="border:1px solid rgba(217,119,6,.35);background:rgba(217,119,6,.1);border-radius:6px;padding:6px 8px;font-size:9.5px" ${P(1)}>⚠️ 该环境仅用于测试</div>
      <div style="border-left:3px solid var(--blue);background:var(--blue-soft);border-radius:4px;padding:6px 8px;font-size:9.5px" ${P(2)}>提示：可以用 ⌘K 打开命令面板。</div>
      <div style="border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:9.5px" ${P(3)}>试用期还剩 3 天 <span style="color:var(--blue)">立即升级</span></div>
    </div></div>`;

  D['scroll-view'] = () => `
    <div class="dm"><div class="dm-scrollbox" ${P(1)}>
      <div class="body">${Array.from({ length: 9 }, (_, i) => `<div class="l" style="width:${88 - i * 5}%"></div>`).join('')}</div>
      <div style="position:absolute;right:2px;top:2px;bottom:2px;width:5px;border-radius:3px;background:rgba(0,0,0,.12)" ${P(2)}><span style="display:block;height:40%;border-radius:3px;background:rgba(0,0,0,.3)"></span></div>
    </div></div>`;

  D['search-field'] = () => `
    <div class="dm"><div style="width:100%;max-width:200px;display:grid;gap:8px">
      <div class="dm-input" style="display:flex;align-items:center;gap:6px;border-radius:999px;padding:0 9px" ${P(1)}>
        ${ic.search}<span style="font-size:9.5px;color:var(--muted-fg);flex:1">搜索</span><span style="font-size:9px;color:var(--muted-fg)">✕</span>
      </div>
      <div class="dm-menu-pop" ${P(2)}>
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
          <span class="grow"></span><span class="tb-btn">${ic.search}</span>
        </div>
        <div style="padding:8px;display:grid;gap:5px"><span class="ln" style="height:5px;border-radius:3px;background:var(--muted);width:60%"></span><span class="ln" style="height:5px;border-radius:3px;background:var(--muted);width:80%"></span></div>
      </div>
    </div></div>`;

  /* ---------------------------- 通用示意图 ---------------------------- */

  function wire(term) {
    const a = term.anatomy || [];
    const labels = a.map((x) => x.name);
    const kind = term.kind || 'panel';
    const L = (i, fb) => labels[i] || fb;

    if (kind === 'window') {
      return `<div class="dm"><div class="mac-shell">
        <div class="mac-titlebar"><span class="mac-lights"><span class="mac-light r"></span><span class="mac-light y"></span><span class="mac-light g"></span></span><span class="ttl">${L(0, '窗口')}</span></div>
        <div class="mac-body">
          <div class="wire-row"><span class="sq"></span><span class="bar w40"></span><span style="font-size:8.5px" class="mono">${L(1, '工具栏')}</span></div>
          <div class="wire-block" style="padding:7px;gap:5px">${labels.slice(2, 6).map((n) => `<div class="wire-row" style="border:0;background:transparent;padding:2px 0"><span class="bar w25"></span><span style="font-size:8.5px">${n}</span></div>`).join('')}</div>
        </div>
      </div></div>`;
    }
    if (kind === 'menu') {
      return `<div class="dm"><div class="dm-inner">
        <div class="dm-menu-pop" style="min-width:0">
          <div class="hd" style="padding-bottom:4px"><div class="n" style="font-size:9.5px">${term.title.split(' ')[0]}</div></div>
          ${labels.slice(0, 5).map((n) => `<div class="mi" style="justify-content:space-between;font-size:9px"><span>${n}</span><span style="color:var(--muted-fg);font-size:8px">›</span></div>`).join('')}
        </div>
      </div></div>`;
    }
    if (kind === 'layout') {
      return `<div class="dm"><div class="wire" style="max-width:220px">
        <div class="wire-block">${labels.slice(0, 4).map((n) => `<div class="wire-row" style="border:0;background:transparent;padding:1px 0"><span class="sq"></span><span style="font-size:8.5px">${n}</span><span class="bar w25"></span></div>`).join('')}</div>
      </div></div>`;
    }
    if (kind === 'motion') {
      return `<div class="dm"><div class="dm-motion" style="max-width:220px">
        ${labels.slice(0, 3).map((n, i) => `<div class="track"><span class="ball ${['linear', 'ease', 'spring'][i % 3]}"></span></div>`).join('')}
        <div class="dm-mono" style="font-size:8.5px;color:var(--muted-fg)">${labels.slice(0, 3).join(' · ') || term.api}</div>
      </div></div>`;
    }
    if (kind === 'text') {
      return `<div class="dm"><div class="dm-type" style="max-width:220px">
        <div class="big">${term.titleZh || term.title}</div>
        <div class="small">${labels.slice(0, 3).join(' · ')}</div>
        <div class="mono">${term.api || ''}</div>
      </div></div>`;
    }
    if (kind === 'table') {
      return `<div class="dm"><div style="width:100%;max-width:230px">
        <table class="dm-table"><tbody>${labels.slice(0, 5).map((n) => `<tr><td style="font-size:9px">${n}</td><td style="color:var(--muted-fg)"><span class="bar" style="display:block;height:5px;width:48px"></span></td></tr>`).join('')}</tbody></table>
      </div></div>`;
    }
    if (kind === 'pointer') {
      return `<div class="dm"><div style="display:grid;gap:8px;justify-items:center">
        <div style="font-size:26px;line-height:1">${'\\u2196'}</div>
        <div style="display:flex;gap:4px">${labels.slice(0, 4).map((n) => `<span class="dm-badge gray">${n}</span>`).join('')}</div>
      </div></div>`;
    }
    if (kind === 'chart') {
      return `<div class="dm"><div style="display:flex;align-items:flex-end;gap:4px;height:52px">
        ${[40, 68, 52, 84, 60, 92].map((h, i) => `<span style="width:10px;height:${h}%;border-radius:3px;background:${i === 5 ? 'var(--blue)' : 'var(--border-strong)'}"></span>`).join('')}
      </div></div>`;
    }
    // control / panel 默认
    return `<div class="dm"><div class="wire" style="max-width:220px">
      ${labels.length
        ? labels.slice(0, 5).map((n, i) => `<div class="wire-row"><span class="sq"></span><span style="font-size:8.5px;flex:1">${n}</span>${i === 0 ? '<span class="kbd-ghost"></span>' : ''}</div>`).join('')
        : `<div class="wire-row"><span class="sq"></span><span class="bar w40"></span></div><div class="wire-row"><span class="sq"></span><span class="bar"></span></div>`}
    </div></div>`;
  }

  window.NTUI_DEMOS = {
    render(term) {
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
