/* ==========================================================================
   NameThatUI 中文版 · 站点逻辑（无构建、无依赖）
   ========================================================================== */
(function () {
  const TERMS = window.NTUI_TERMS || [];
  const bySlug = Object.create(null);
  TERMS.forEach((t) => (bySlug[t.slug] = t));

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const platformLabel = (p) => (p === 'macos' ? 'macOS' : 'Web');
  const plain = (t) => t.zh;

  /* ------------------------------- 主题 ------------------------------- */
  const THEME_KEY = 'ntui-theme';
  function applyTheme(mode) {
    const root = document.documentElement;
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = mode === 'dark' || (mode === 'auto' && sysDark);
    root.classList.toggle('dark', dark);
    const btn = $('#theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', dark ? '切换到浅色模式' : '切换到深色模式');
      btn.innerHTML = dark ? ICON.sun : ICON.moon;
    }
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  }
  function currentTheme() {
    return localStorage.getItem(THEME_KEY) || 'auto';
  }
  function toggleTheme() {
    const now = document.documentElement.classList.contains('dark');
    const next = now ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  }

  const ICON = {
    sun: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3.1" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.6v1.5M8 12.9v1.5M2.5 8H1M15 8h-1.5M3.6 3.6 4.7 4.7M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13.2 9.8A5.6 5.6 0 0 1 6.2 2.8 5.6 5.6 0 1 0 13.2 9.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    search:
      '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.2" stroke="currentColor" stroke-width="1.4"/><path d="M10.4 10.4 13.5 13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    copy:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 5.5v-2A1.5 1.5 0 0 0 9 2H4a1.5 1.5 0 0 0-1.5 1.5V9A1.5 1.5 0 0 0 4 10.5h1.5" stroke="currentColor" stroke-width="1.4"/></svg>',
    check:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    save: '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 3.5h8L13.5 6v6.5h-11v-9Z" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 3.5v3h5v-3M5.5 12.5v-3.2h5v3.2" stroke="currentColor" stroke-width="1.3"/></svg>',
    md: '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><rect x="2" y="3.5" width="12" height="9" rx="1.4" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 10V6l1.8 2L8 6v4M10.5 6v4M9 8.6 10.5 10l1.5-1.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share:
      '<svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M8 10.5V2.5M5.2 5 8 2.2 10.8 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 9v3.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
  };

  /* ------------------------------ 卡片渲染 ------------------------------ */
  function cardHTML(t) {
    return `
      <article class="card">
        <a class="card-demo" href="#/${t.slug}" aria-label="${esc(t.zh)} ${esc(t.en)}">
          <div class="demo-stage">${window.NTUI_DEMOS.render(t)}</div>
        </a>
        <div class="card-meta">
          <div class="card-title-row">
            <h3 class="card-title"><a href="#/${t.slug}">${esc(t.zh)}</a></h3>
            ${t.isNew ? '<span class="badge-new">新</span>' : ''}
            <span class="card-platform">${platformLabel(t.platform)}</span>
          </div>
          <a class="card-api" href="#/${t.slug}">${esc(t.api)}</a>
          <p class="card-desc">${esc(t.tag)}</p>
        </div>
      </article>`;
  }

  /* ------------------------------ 首页 ------------------------------ */
  const state = { platform: 'all', sort: 'new', q: '', limit: 0 };

  /* 大白话 → 词条里真实用到的说法。
     用户说「滑上来的」「灰方块」时，字面上和词条对不上，这里补一层同义扩展。 */
  const PLAIN = [
    [/滑上|滑出|升上|从下(面|方)|底部弹出/, ['底部面板', '抽屉', 'sheet']],
    [/灰(色)?(方块|块)|骨架/, ['骨架屏', 'skeleton']],
    [/转圈|加载|loading/, ['加载', 'spinner', '进度']],
    [/红点|小红点|角标/, ['徽标', 'badge', '圆点', '标记']],
    [/弹(出|窗)|浮层|浮起来/, ['浮层', '弹窗', '模态', 'popover', 'dialog']],
    [/左右拖|拖动|拖拽|拉着/, ['滑块', '拖放', 'resize', 'drag']],
    [/验证码|短信码|六位/, ['验证码', 'otp']],
    [/空白|没内容|空空的|啥也没有/, ['空状态', 'empty']],
    [/侧边|左边栏|右边栏|侧栏/, ['侧边栏', 'sidebar', '抽屉']],
    [/吸顶|固定在上|顶(部|上)那条/, ['吸顶', 'sticky']],
    [/折叠|展开|收起/, ['折叠面板', '展开三角', 'disclosure']],
    [/打勾|勾选|开关|切换/, ['复选框', '开关', '切换组', 'checkbox']],
  ];
  function plainExtras(q) {
    const out = [];
    for (const [re, words] of PLAIN) if (re.test(q)) out.push(...words);
    return out;
  }

  function match(term, q) {
    if (!q) return true;
    const hay = [term.zh, term.en, term.api, term.tag, (term.aka || []).join(' '), (term.phrases || []).join(' '), term.slug]
      .join(' ')
      .toLowerCase();
    const ql = q.toLowerCase();
    const words = ql.split(/\s+/).filter(Boolean);
    if (words.every((w) => hay.includes(w))) return true;
    return plainExtras(ql).some((w) => hay.includes(w));
  }

  function score(term, q) {
    if (!q) return 1;
    const ql = q.toLowerCase().trim();
    const en = (term.en || '').toLowerCase();
    const enBase = en.replace(/\(.*?\)/g, '').trim();
    const zh = (term.zh || '').toLowerCase();
    const aka = (term.aka || []).map((a) => a.toLowerCase());
    const rest = [term.tag, term.api, (term.phrases || []).join(' ')].join(' ').toLowerCase();
    let s = 0;
    if (en === ql || zh === ql || enBase === ql) s = 100;
    else if (en.startsWith(ql) || zh.startsWith(ql) || enBase.startsWith(ql)) s = 80;
    else if (aka.includes(ql)) s = 72;
    else if (aka.some((a) => a.startsWith(ql))) s = 62;
    else if (en.includes(ql) || zh.includes(ql)) s = 50;
    else if (aka.some((a) => a.includes(ql))) s = 40;
    else if (rest.includes(ql)) s = 24;
    else if ((term.slug || '').includes(ql)) s = 18;
    if (!s) {
      const hay = [zh, en, aka.join(' '), rest].join(' ');
      if (plainExtras(ql).some((w) => hay.includes(w))) s = 22; // 大白话兜底
    }
    if (!s) return 0;
    return s + (term.hot || 0) / 1000;
  }

  function listTerms() {
    let arr = TERMS.filter((t) => (state.platform === 'all' ? true : t.platform === state.platform));
    arr = arr.filter((t) => match(t, state.q));
    if (state.sort === 'new')
      arr = arr.slice().sort((a, b) => {
        const ax = a.addedAt || '';
        const bx = b.addedAt || '';
        if (ax !== bx) return ax < bx ? 1 : -1; // 自动收录的按时间倒序排在前面
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      });
    if (state.sort === 'hot') arr = arr.slice().sort((a, b) => (b.hot || 0) - (a.hot || 0));
    if (state.sort === 'random') arr = arr.slice().sort(() => Math.random() - 0.5);
    return arr;
  }

  function renderHome() {
    const total = TERMS.length;
    const macCount = TERMS.filter((t) => t.platform === 'macos').length;
    const webCount = total - macCount;
    $('#view').innerHTML = `
      <div class="wrap">
      <section class="hero">
        <div class="recent">
          <span class="label">最近新增</span>
          ${TERMS.filter((t) => t.isNew)
            .slice(0, 3)
            .map((t) => `<a href="#/${t.slug}">${esc(t.zh)}</a>`)
            .join('')}
        </div>
        <h1>这个 <em>UI</em> 元素叫什么？</h1>
        <p class="hero-sub">UI 的视觉词典。用你自己的大白话说出那个东西，就能拿到它的真名、对应的 API 符号，以及一段可以直接粘给 AI 编程助手的 Prompt。</p>
        <div class="hero-search">
          <div class="field">
            ${ICON.search}
            <input id="hero-input" type="text" autocomplete="off" spellcheck="false"
              placeholder="比如「点一下就弹出来、点外面就消失的那个框」" aria-label="搜索 UI 元素">
            <span class="kbd">⌘K</span>
          </div>
        </div>
        <div class="hero-hints">
          <span>连名字都叫不出口的<em>风格</em>？<a href="#/about">先看使用说明</a></span>
          <span>在任意词条上<strong>双击单词</strong>可查释义。</span>
        </div>
      </section>

      <section class="browser">
        <div class="toolbar" role="tablist" aria-label="平台筛选">
          <button class="tab" role="tab" data-platform="all" aria-selected="${state.platform === 'all'}">全部 <span class="count">${total}</span></button>
          <button class="tab" role="tab" data-platform="macos" aria-selected="${state.platform === 'macos'}">macOS <span class="count">${macCount}</span></button>
          <button class="tab" role="tab" data-platform="web" aria-selected="${state.platform === 'web'}">Web <span class="count">${webCount}</span></button>
          <div class="toolbar-right">
            <button class="sort-btn" data-sort="new" aria-pressed="${state.sort === 'new'}">最新</button>
            <button class="sort-btn" data-sort="hot" aria-pressed="${state.sort === 'hot'}">热门</button>
            <button class="sort-btn" data-sort="random" aria-pressed="${state.sort === 'random'}">随机一个</button>
          </div>
        </div>
        <div class="cards-grid" id="grid"></div>
      </section>
      </div>`;

    const input = $('#hero-input');
    input.value = state.q;
    input.addEventListener('input', () => {
      state.q = input.value.trim();
      paintGrid();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        input.value = '';
        state.q = '';
        paintGrid();
        input.blur();
      }
    });
    $$('.tab').forEach((b) =>
      b.addEventListener('click', () => {
        state.platform = b.dataset.platform;
        $$('.tab').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
        paintGrid();
      })
    );
    $$('.sort-btn').forEach((b) =>
      b.addEventListener('click', () => {
        state.sort = b.dataset.sort;
        $$('.sort-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        paintGrid();
      })
    );
    paintGrid();
  }

  function paintGrid() {
    const grid = $('#grid');
    if (!grid) return;
    const arr = listTerms();
    grid.innerHTML = arr.length
      ? arr.map(cardHTML).join('')
      : `<div class="empty-result">没有找到匹配「${esc(state.q)}」的词条。<br>换个说法试试，比如更口语的描述，或者直接按 ⌘K 搜英文名。</div>`;
  }

  /* ------------------------------ 详情页 ------------------------------ */
  function termHTML(t) {
    const idx = TERMS.indexOf(t);
    const prev = TERMS[(idx - 1 + TERMS.length) % TERMS.length];
    const next = TERMS[(idx + 1) % TERMS.length];
    const rel = (t.rel || []).map((s) => bySlug[s]).filter(Boolean);

    return `
      <div class="crumbs">
        <a href="#/">索引</a><span class="slash">/</span>
        <a href="#/" data-platform-link="${t.platform}">${platformLabel(t.platform)}</a><span class="slash">/</span>
        <span>${esc(t.zh)}</span>
        <div class="term-actions">
          <button class="pill-btn" id="share-btn">${ICON.share}<span class="txt">分享</span></button>
          <button class="pill-btn" id="md-btn">${ICON.md}<span class="txt">复制为 Markdown</span></button>
        </div>
      </div>

      <div class="term-grid">
        <div class="demo-col">
          <div class="demo-panel" id="demo-panel">
            <div class="demo-stage">${window.NTUI_DEMOS.render(t, { surface: 'detail' })}</div>
          </div>
          <div class="demo-hint"><span class="n">1</span> 悬停右侧的解剖条目，图上对应的部分会亮起来。${
            window.NTUI_UP && window.NTUI_UP[t.slug]
              ? '<span class="hint-more">图上可直接动手：蓝按钮折叠工具栏，导航可切换。</span>'
              : ''
          }</div>
        </div>

        <div class="term-main">
          <div class="term-head">
            <h1>${esc(t.zh)}<span class="term-en">${esc(t.en)}</span></h1>
            <div class="term-api"><span class="slash">/</span>${esc(t.api)}<span class="slash">/</span></div>
            ${t.aka && t.aka.length ? `<div class="term-aka">也叫 <b>${t.aka.map(esc).join('</b>、<b>')}</b></div>` : ''}
            ${t.auto ? `<div class="term-auto">这条是上游新增后由 AI 自动补全的，欢迎在 GitHub 提 PR 修订中文。</div>` : ''}
          </div>

          <p class="term-def">${esc(t.def)}</p>

          ${
            t.phrases && t.phrases.length
              ? `<div class="section">
                  <h2 class="section-label">你会怎么描述它…</h2>
                  <div class="phrases">${t.phrases.map((p) => `<span class="phrase">「${esc(p)}」</span>`).join('')}</div>
                  <p class="you-meant">…你说的其实是 <b>${esc(t.zh)}（${esc(t.en)}）</b>。</p>
                </div>`
              : ''
          }

          ${
            t.parts && t.parts.length
              ? `<div class="section">
                  <h2 class="section-label">解剖 — 每个部分都有名字</h2>
                  <ol class="anatomy" id="anatomy">
                    ${t.parts
                      .map(
                        (p, i) => `<li data-idx="${i + 1}">
                          <span class="num">${i + 1}</span>
                          <div class="min-w-0">
                            <span class="name">${esc(p.n)}</span>
                            ${p.c ? `<code class="code">${esc(p.c)}</code>` : ''}
                            ${p.g ? `<p class="gloss">${esc(p.g)}</p>` : ''}
                          </div>
                        </li>`
                      )
                      .join('')}
                  </ol>
                </div>`
              : ''
          }

          ${
            t.prompt
              ? `<div class="section">
                  <h2 class="section-label">Prompt — 直接粘给 AI 编程助手</h2>
                  <div class="copy-box"><p>${esc(t.prompt)}</p>
                    <button class="copy" data-copy="${esc(t.prompt)}" aria-label="复制 Prompt">${ICON.copy}</button>
                  </div>
                </div>`
              : ''
          }

          ${
            t.debug
              ? `<div class="section">
                  <h2 class="section-label">Debug Prompt — 当它出问题时</h2>
                  <p class="section-lead">先粘这一段，再描述你看到的现象——它会把常见的翻车点先排一遍。</p>
                  <div class="copy-box"><p>${esc(t.debug)}</p>
                    <button class="copy" data-copy="${esc(t.debug)}" aria-label="复制 Debug Prompt">${ICON.copy}</button>
                  </div>
                </div>`
              : ''
          }

          ${
            t.code && t.code.length
              ? `<div class="section">
                  <h2 class="section-label">代码里它叫什么</h2>
                  <p class="section-lead">同一个东西，各家框架叫法不同。挑一行和你项目对得上的用。</p>
                  <table class="code-table"><tbody>
                    ${t.code
                      .map(
                        (c) => `<tr><td class="k">${esc(c.k)}</td><td class="v">${esc(c.v)}</td>${c.note ? `<td class="n">${esc(c.note)}</td>` : ''}</tr>`
                      )
                      .join('')}
                  </tbody></table>
                </div>`
              : ''
          }

          ${
            rel.length
              ? `<div class="section">
                  <h2 class="section-label">相关词条</h2>
                  <div class="chips">
                    ${rel
                      .map(
                        (r) => `<a class="chip" href="#/${r.slug}">${esc(r.zh)} <span class="p">${platformLabel(r.platform)}</span></a>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }

          <div class="term-nav">
            <a href="#/${prev.slug}"><span class="dir">上一条</span><span class="t">${esc(prev.zh)}</span></a>
            <a class="next" href="#/${next.slug}"><span class="dir">下一条</span><span class="t">${esc(next.zh)}</span></a>
          </div>
        </div>
      </div>`;
  }

  function markdownFor(t) {
    const lines = [];
    lines.push(`# ${t.zh}（${t.en}）`);
    lines.push('');
    lines.push(`> API：\`${t.api}\``);
    if (t.aka && t.aka.length) lines.push(`> 也叫：${t.aka.join('、')}`);
    lines.push('');
    lines.push(t.def);
    lines.push('');
    if (t.phrases && t.phrases.length) {
      lines.push('## 你会怎么描述它');
      t.phrases.forEach((p) => lines.push(`- 「${p}」`));
      lines.push('');
    }
    if (t.parts && t.parts.length) {
      lines.push('## 解剖');
      t.parts.forEach((p, i) => {
        lines.push(`${i + 1}. **${p.n}**${p.c ? ` \`${p.c}\`` : ''}${p.g ? `——${p.g}` : ''}`);
      });
      lines.push('');
    }
    if (t.prompt) lines.push('## Prompt', '', '```text', t.prompt, '```', '');
    if (t.debug) lines.push('## Debug Prompt', '', '```text', t.debug, '```', '');
    if (t.code && t.code.length) {
      lines.push('## 代码里它叫什么', '', '| 环境 | 名称 |', '| --- | --- |');
      t.code.forEach((c) => lines.push(`| ${c.k} | \`${c.v}\`${c.note ? ` ${c.note}` : ''} |`));
      lines.push('');
    }
    return lines.join('\n');
  }

  function renderTerm(t) {
    $('#view').innerHTML = `<div class="term-page wrap">${termHTML(t)}</div>`;
    bindTerm(t);
    window.scrollTo({ top: 0 });
    document.title = `${t.zh}（${t.en}）— NameThatUI 中文版`;
  }

  function bindTerm(t) {
    // 解剖高亮：marker 环 + 徽章变黄，与原站同一套机制
    $$('#anatomy li').forEach((li) => {
      const n = li.dataset.idx;
      const targets = $$(`[data-part~="${n}"]`);
      targets.forEach((el) => {
        el.classList.add('part-ring');
        // 自带内边距的目标（比如命令分组的 p-1.5）沿内容盒画框：
        // 贴着边框盒画会压到卡片边框和上下行的分割线，看着像框歪了
        const cs = getComputedStyle(el);
        const pad = Math.min(
          parseFloat(cs.paddingTop) || 0,
          parseFloat(cs.paddingRight) || 0,
          parseFloat(cs.paddingBottom) || 0,
          parseFloat(cs.paddingLeft) || 0
        );
        const inset = Math.max(-6, Math.min(0, -(pad - 2)));
        el.style.setProperty('--ring-inset', `${inset}px`);
      });
      const lit = (on) => {
        li.dataset.lit = String(on);
        targets.forEach((el) => {
          el.classList.toggle('part-ring-on', on);
          // 快照 demo 只用我们自己的 outline 环：上游那套 ntui-ring-on::after 是贴着
          // 边框盒画的，两者叠一起会变双线，且贴边会压到卡片边框
          if (!el.closest('.ntui-up') && (el.classList.contains('ntui-ring') || el.classList.contains('ntui-ring-inset')))
            el.classList.toggle('ntui-ring-on', on);
        });
        $$(`[data-badge="${n}"]`).forEach((b) => (b.dataset.lit = String(on)));
      };
      li.addEventListener('mouseenter', () => lit(true));
      li.addEventListener('mouseleave', () => lit(false));
    });

    // 图上徽章 → 反查解剖条目
    $$('[data-goto]').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const li = $(`#anatomy li[data-idx="${b.dataset.goto}"]`);
        if (!li) return;
        li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        li.dataset.lit = 'true';
        setTimeout(() => (li.dataset.lit = 'false'), 900);
      })
    );

    bindUpDemo();

    // 复制
    $$('[data-copy]').forEach((btn) =>
      btn.addEventListener('click', async () => {
        await copyText(btn.dataset.copy);
        btn.classList.add('copied');
        btn.innerHTML = ICON.check;
        flash('已复制到剪贴板');
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = ICON.copy;
        }, 1600);
      })
    );

    $('#md-btn').addEventListener('click', async () => {
      await copyText(markdownFor(t));
      flash('整页 Markdown 已复制');
    });
    $('#share-btn').addEventListener('click', async () => {
      const url = location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title: `${t.zh}（${t.en}）`, url });
          return;
        } catch (e) {}
      }
      await copyText(url);
      flash('链接已复制');
    });
  }

  /* ---------------------- 上游快照 demo 的交互 ----------------------
     照抄 namethatui.com 的行为，只做两件：折叠工具栏、切胶囊导航。
     折叠时图标组 width/margin/opacity 200ms 收掉并加 inert，
     箭头 rotate-180，aria-label 在 Collapse/Expand 之间切换；
     导航只换 aria-current 与两套配色类，没有位移滑块。 */
  function bindUpDemo() {
    const root = $('.ntui-up');
    if (!root) return;

    // 1) 工具栏折叠
    $$('[data-toggle]').forEach((btn) => {
      const bar = btn.closest('[role="toolbar"]');
      const stash =
        bar && [...bar.children].find((el) => el.classList.contains('transition-[width,margin,opacity]'));
      if (!bar || !stash) return;
      const chevron = btn.querySelector('svg');
      const apply = (collapsed) => {
        btn.setAttribute('aria-expanded', String(!collapsed));
        btn.setAttribute('aria-label', collapsed ? 'Expand toolbar' : 'Collapse toolbar');
        stash.classList.toggle('w-0', collapsed);
        stash.classList.toggle('w-[88px]', !collapsed);
        stash.classList.toggle('mr-0', collapsed);
        stash.classList.toggle('mr-1', !collapsed);
        stash.classList.toggle('opacity-0', collapsed);
        stash.classList.toggle('opacity-100', !collapsed);
        if (chevron) chevron.classList.toggle('rotate-180', collapsed);
        if (collapsed) stash.setAttribute('inert', '');
        else stash.removeAttribute('inert');
      };
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        apply(btn.getAttribute('aria-expanded') === 'true');
      });
    });

    // 2) 胶囊导航切换
    const ON = ['bg-slate-900', 'text-white', 'dark:bg-white', 'dark:text-slate-900'];
    const OFF = ['text-slate-700', 'hover:bg-slate-900/8', 'dark:text-white/75', 'dark:hover:bg-white/10'];
    $$('[role="navigation"] [data-link]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        $$('[role="navigation"] [data-link]').forEach((other) => {
          const on = other === btn;
          ON.forEach((c) => other.classList.toggle(c, on));
          OFF.forEach((c) => other.classList.toggle(c, !on));
          if (on) other.setAttribute('aria-current', 'page');
          else other.removeAttribute('aria-current');
        });
      });
    });
  }

  /* ------------------------------ 命令面板 ------------------------------ */
  let paletteItems = [];
  let paletteIdx = 0;

  function openPalette(prefill) {
    const ov = $('#palette-overlay');
    ov.dataset.open = 'true';
    const inp = $('#palette-input');
    inp.value = prefill || '';
    renderPalette(inp.value);
    setTimeout(() => inp.focus(), 10);
  }
  function closePalette() {
    $('#palette-overlay').dataset.open = 'false';
  }
  function renderPalette(q) {
    const arr = TERMS.filter((t) => match(t, q))
      .map((t) => [t, score(t, q)])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 24)
      .map((x) => x[0]);
    paletteItems = arr;
    paletteIdx = 0;
    const list = $('#palette-list');
    list.innerHTML = arr.length
      ? arr
          .map(
            (t, i) => `<button class="palette-item" data-i="${i}" data-active="${i === 0}">
              <span class="t">${esc(t.zh)}</span>
              <span class="s">${esc(t.en)} · ${esc(t.tag)}</span>
              <span class="p">${platformLabel(t.platform)}</span>
            </button>`
          )
          .join('')
      : `<div class="palette-empty">没有匹配项。试试更口语的描述，或者直接搜 API 名称。</div>`;
    $$('.palette-item', list).forEach((b) =>
      b.addEventListener('click', () => {
        location.hash = '#/' + paletteItems[+b.dataset.i].slug;
        closePalette();
      })
    );
  }
  function paletteMove(d) {
    if (!paletteItems.length) return;
    paletteIdx = (paletteIdx + d + paletteItems.length) % paletteItems.length;
    $$('#palette-list .palette-item').forEach((el, i) => el.dataset.active = String(i === paletteIdx));
    const active = $(`#palette-list .palette-item[data-i="${paletteIdx}"]`);
    if (active) active.scrollIntoView({ block: 'nearest' });
  }
  function paletteEnter() {
    const t = paletteItems[paletteIdx];
    if (t) {
      location.hash = '#/' + t.slug;
      closePalette();
    }
  }

  /* ------------------------------ 双击查词 ------------------------------ */
  function lookup(word) {
    const raw = String(word).trim();
    if (!raw) return null;
    const w = raw
      .replace(/[，。、,.!?！？"'“”‘’（）()\[\]【】…·]/g, '')
      .replace(/[的了是在和与及等就还也都]/g, '')
      .trim()
      .toLowerCase();
    if (!w) return null;

    let best = null;
    let bestScore = 0;
    for (const t of TERMS) {
      const names = [t.zh, t.en.replace(/\(.*?\)/g, ''), t.en, ...(t.aka || [])]
        .map((x) => String(x).trim().toLowerCase())
        .filter(Boolean);
      for (const n of names) {
        let sc = 0;
        if (n === w) sc = 100;
        else if (n.length >= 2 && (w.includes(n) || n.includes(w))) sc = Math.min(n.length, w.length);
        if (sc > bestScore) {
          bestScore = sc;
          best = t;
        }
      }
    }
    return bestScore >= 2 ? best : null;
  }

  function showGlossary(x, y, word) {
    const pop = $('#glossary-pop');
    const hit = lookup(word);
    if (hit) {
      pop.innerHTML = `<b>${esc(hit.zh)} · ${esc(hit.en)}</b>${esc(hit.tag)}<a class="go" href="#/${hit.slug}">查看完整词条 →</a>`;
    } else {
      pop.innerHTML = `<b>「${esc(word)}」</b>词典里还没收录这个词。可以用 ⌘K 搜搜看相关的控件。<a class="go" href="#" data-search="${esc(word)}">搜「${esc(word)}」→</a>`;
    }
    pop.dataset.open = 'true';
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.min(window.innerWidth - r.width - 12, Math.max(12, x - r.width / 2)) + 'px';
    pop.style.top = Math.min(window.innerHeight - r.height - 12, y + 14) + 'px';
    const link = $('[data-search]', pop);
    if (link)
      link.addEventListener('click', (e) => {
        e.preventDefault();
        state.q = word;
        location.hash = '#/';
        setTimeout(() => {
          const inp = $('#hero-input');
          if (inp) {
            inp.value = word;
            state.q = word;
            paintGrid();
          }
        }, 60);
      });
  }

  /* ------------------------------ 交互（demo 内部） ------------------------------ */
  function bindDemoInteractions() {
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-act]');
      if (!el) return;
      const act = el.dataset.act;

      if (act === 'toast') {
        const slot = el.closest('.dm-toast-stage')?.querySelector('[data-toast-slot]');
        if (!slot) return;
        slot.innerHTML = `<div class="dm-toast">
            <span class="ok">${ICON.check}</span>更改已保存
            <span class="undo">撤销</span>
            <span class="x">${'<svg width="8" height="8" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'}</span>
          </div>`;
        setTimeout(() => (slot.innerHTML = ''), 3200);
      }
      if (act === 'tab') {
        const wrap = el.closest('.dm-tabs');
        $$('.dm-tab', wrap).forEach((b) => b.setAttribute('aria-selected', String(b === el)));
      }
      if (act === 'acc') {
        const item = el.closest('.dm-acc-item');
        item.dataset.open = item.dataset.open === 'true' ? 'false' : 'true';
      }
      if (act === 'switch') {
        el.setAttribute('aria-checked', el.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      }
      if (act === 'check') {
        el.dataset.checked = el.dataset.checked === 'true' ? 'false' : 'true';
        el.innerHTML = el.dataset.checked === 'true' ? ICON.check : '';
      }
      if (act === 'radio') {
        const group = el.dataset.group;
        if (group) {
          $$(`[data-act="radio"][data-group="${group}"]`).forEach((r) => (r.dataset.checked = String(r === el)));
        } else {
          const parent = el.closest('.dm-choice');
          if (parent) {
            $$('.dm-choice', parent.parentElement).forEach((c) => {
              c.dataset.checked = String(c === parent);
              const r = $('.dm-radio', c);
              if (r) r.dataset.checked = String(c === parent);
            });
          }
        }
      }
      if (act === 'choice') {
        const parent = el.closest('.dm-choices');
        $$('.dm-choice', parent).forEach((c) => {
          c.dataset.checked = String(c === el);
          const r = $('.dm-radio', c);
          if (r) r.dataset.checked = String(c === el);
        });
      }
      if (act === 'seg') {
        const wrap = el.parentElement;
        $$('button', wrap).forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      }
      if (act === 'step') {
        const box = el.closest('.dm-stepper');
        const v = $('[data-stepper-val]', box);
        let n = parseInt(v.textContent, 10) || 0;
        n = Math.max(0, n + Number(el.dataset.dir));
        v.textContent = String(n);
      }
      if (act === 'bold' || act === 'italic') {
        const on = el.getAttribute('aria-pressed') !== 'true';
        el.setAttribute('aria-pressed', String(on));
        const hit = el.closest('.sel-card')?.querySelector('[data-sel]');
        if (hit) hit.classList.toggle(act === 'bold' ? 'is-bold' : 'is-italic', on);
      }
      if (act === 'rowsel') {
        el.setAttribute('aria-checked', el.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
        syncBulk(el.closest('.sel-card'));
      }
      if (act === 'clearsel') {
        const card = el.closest('.sel-card');
        $$('.sel-row', card).forEach((r) => r.setAttribute('aria-checked', 'false'));
        syncBulk(card);
      }
      if (act === 'replay') {
        const wrap = el.closest('.sku-wrap');
        $$('.sku-block, .sku-line, .sku-sweep, .sku-spinner', wrap).forEach((n) => {
          n.style.animation = 'none';
          void n.offsetWidth;
          n.style.animation = '';
        });
      }
      if (act === 'otp') {
        const inputs = $$('input', el);
        inputs.forEach((inp, i) => {
          inp.addEventListener('input', () => {
            inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
            if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
          });
          inp.addEventListener('keydown', (ev) => {
            if (ev.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
          });
        });
        el.addEventListener('click', (ev) => { if (ev.target.tagName === 'INPUT') ev.target.focus(); });
      }
    });

    // 滑块
    document.addEventListener('pointerdown', (e) => {
      const slider = e.target.closest('[data-act="slider"]');
      if (slider) {
        const move = (ev) => {
          const r = slider.getBoundingClientRect();
          const pct = Math.max(0, Math.min(100, ((ev.clientX - r.left) / r.width) * 100));
          $('.fill', slider).style.width = pct + '%';
          $('.knob', slider).style.left = pct + '%';
          const box = slider.closest('div').parentElement;
          const out = $('[data-slider-val]', slider.closest('div[style]') || document);
          if (out) out.textContent = String(Math.round(pct));
        };
        move(e);
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        e.preventDefault();
      }

      const cmp = e.target.closest('[data-act="compare"]');
      const knob = cmp && $('[data-handle]', cmp);
      if (cmp && knob && !e.target.closest('[data-goto]')) {
        const fromX = (x) => {
          const r = cmp.getBoundingClientRect();
          setCompare(knob, ((x - r.left) / r.width) * 100);
        };
        const move = (ev) => fromX(ev.clientX);
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', up);
        };
        fromX(e.clientX);
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
        e.preventDefault();
      }
    });

    // 对比滑块：键盘微调（←/→ 1%，Shift 10%，Home/End 到两端）
    document.addEventListener('keydown', (e) => {
      const knob = e.target.closest?.('[data-handle]');
      if (!knob) return;
      const cur = +knob.getAttribute('aria-valuenow') || 0;
      const step = e.shiftKey ? 10 : 1;
      let next = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = cur - step;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = cur + step;
      else if (e.key === 'PageDown') next = cur - 10;
      else if (e.key === 'PageUp') next = cur + 10;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = 100;
      if (next === null) return;
      e.preventDefault();
      setCompare(knob, next);
    });
  }

  // 批量操作条：勾选数归零时整条必须消失
  function syncBulk(card) {
    if (!card) return;
    const n = $$('.sel-row', card).filter((r) => r.getAttribute('aria-checked') === 'true').length;
    const bar = $('[data-bulk]', card);
    const cnt = $('[data-cnt]', card);
    if (cnt) cnt.textContent = String(n);
    if (bar) bar.dataset.empty = String(n === 0);
  }

  function setCompare(knob, pct) {
    const cmp = knob.closest('[data-act="compare"]');
    if (!cmp) return;
    const p = Math.round(Math.max(0, Math.min(100, pct)));
    const clip = $('.cmp-clip', cmp);
    const div = $('.cmp-divider', cmp);
    if (clip) clip.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    if (div) div.style.left = p + '%';
    knob.setAttribute('aria-valuenow', String(p));
    knob.setAttribute('aria-valuetext', `${p}% 修改前`);
  }

  /* ------------------------------ 工具函数 ------------------------------ */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  }
  let flashTimer;
  function flash(msg) {
    const el = $('#mini-toast');
    el.innerHTML = `<span class="ok">✓</span>${esc(msg)}`;
    el.dataset.open = 'true';
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => (el.dataset.open = 'false'), 1800);
  }

  /* ------------------------------ 路由 ------------------------------ */
  function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    if (!hash) {
      document.title = 'NameThatUI 中文版 — 这个 UI 元素叫什么？';
      renderHome();
      document.body.dataset.view = 'home';
      window.scrollTo(0, 0);
      return;
    }
    if (hash === 'about') {
      renderAbout();
      return;
    }
    const t = bySlug[hash];
    if (t) {
      renderTerm(t);
      document.body.dataset.view = 'term';
    } else {
      location.hash = '#/';
    }
  }

  function renderAbout() {
    document.title = '使用说明 — NameThatUI 中文版';
    $('#view').innerHTML = `
      <div class="term-page wrap" style="max-width:760px">
        <div class="crumbs"><a href="#/">索引</a><span class="slash">/</span><span>使用说明</span></div>
        <h1 style="font-size:clamp(26px,3.4vw,38px);letter-spacing:-.03em;margin:0">一个能说出「那个东西」的词典</h1>
        <p class="term-def">这是 namethatui.com 的中文版复刻：把界面上那些说得出感觉、说不出名字的零件，一个个正名、拆开、标上代码里的叫法，并配一段能让 AI 直接照做的 Prompt。中文词条与英文原名并排出现，方便你在英文文档、设计稿和代码之间对上号。</p>
        <div class="sync-line" id="sync-status" hidden></div>

        <div class="section">
          <h2 class="section-label">三种用法</h2>
          <ol class="anatomy">
            <li><span class="num">1</span><div><span class="name">用大白话搜</span><p class="gloss">在搜索框里写「点了外面就消失的框」，比记术语容易。搜索会同时匹配中文名、英文名、别名、API 符号和口语描述。</p></div></li>
            <li><span class="num">2</span><div><span class="name">看解剖图</span><p class="gloss">每个词条把一个控件拆成若干部件，每个部件都有中英名字和对应的 API。悬停条目，左图会亮起对应位置。</p></div></li>
            <li><span class="num">3</span><div><span class="name">抄 Prompt</span><p class="gloss">Prompt 段可以直接粘给 Claude Code、Cursor、Copilot；Debug Prompt 用来排查「做出来了但不对」的情况。</p></div></li>
          </ol>
        </div>
        <div class="section">
          <h2 class="section-label">快捷键</h2>
          <table class="code-table"><tbody>
            <tr><td class="k">⌘K / Ctrl K</td><td class="v">打开命令面板</td></tr>
            <tr><td class="k">↑ ↓</td><td class="v">在命令面板里移动</td></tr>
            <tr><td class="k">↵</td><td class="v">打开选中的词条</td></tr>
            <tr><td class="k">Esc</td><td class="v">关闭面板 / 清空搜索</td></tr>
            <tr><td class="k">双击单词</td><td class="v">查这个词对应的词条</td></tr>
          </tbody></table>
        </div>
        <div class="section">
          <h2 class="section-label">术语怎么定</h2>
          <p class="section-lead">中文 UI 叫法并不统一，同一个东西常有三种说法。这里的取舍顺序是：</p>
          <div class="policy">
            <div class="policy-row"><span class="k">1</span><div><b>有官方中文就照官方</b><p>Apple 中文 HIG 的「颜色池」「级别指示器」「菜单栏附加项」「插入点」。</p></div></div>
            <div class="policy-row"><span class="k">2</span><div><b>组件库有公认译法就用组件库的</b><p>折叠面板（Collapse）、标签页（Tabs）、表单项（Form.Item）、文字提示（Tooltip）、气泡卡片（Popover）。</p></div></div>
            <div class="policy-row"><span class="k">3</span><div><b>没有公认译法就中英并列</b><p>Sheet、Chip、Toast、Popover —— 中文名后面保留英文原名，避免和别家叫法打架。</p></div></div>
            <div class="policy-row"><span class="k">4</span><div><b>解剖部件一律「中文（English）」</b><p>组件库之间译法差异最大，英文原名才是能拿去搜文档的那个。</p></div></div>
          </div>
          <p class="section-lead" style="margin-top:10px">所以「Collapsed ancestors」不会被直译成「折叠的祖先」，而是「折叠的中间层级」——面包屑里那截省略号，指的是被省略掉的上级层级。</p>
        </div>
        <div class="section">
          <h2 class="section-label">说明</h2>
          <p class="section-lead">原站由 Fowl Labs 制作（namethatui.com）。本中文版为学习与检索用途的非官方复刻：条目结构与英文术语来自原站，中文释义、口语描述与 Prompt 按中文使用习惯重写。视觉与文案若与原站冲突，以「中文可读性」优先。</p>
        </div>
      </div>`;
    window.scrollTo({ top: 0 });
    loadSyncStatus();
  }

  async function loadSyncStatus() {
    const el = $('#sync-status');
    if (!el) return;
    try {
      const res = await fetch('tools/upstream-snapshot.json', { cache: 'no-store' });
      if (!res.ok) return;
      const snap = await res.json();
      const remote = Object.keys(snap.terms || {}).length;
      const local = TERMS.length;
      const d = snap.lastChecked ? new Date(snap.lastChecked) : null;
      const when = d
        ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(
            d.getHours()
          ).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
        : '未知';
      const gap = remote - local;
      const autoCount = TERMS.filter((t) => t.auto).length;
      el.innerHTML = `<span class="dot-ok"></span>上游同步：<b>${when}</b> 检查 · 上游 ${remote} 条 · 本地 ${local} 条${
        gap > 0 ? ` · <b style="color:var(--marker)">缺 ${gap} 条</b>` : ' · 已对齐'
      }${autoCount ? ` · 其中自动收录 ${autoCount} 条` : ''}`;
      el.hidden = false;
    } catch (e) {
      /* 本地 file:// 打开时读不到 JSON，忽略 */
    }
  }

  /* ------------------------------ 启动 ------------------------------ */
  function init() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    applyTheme(currentTheme());
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (currentTheme() === 'auto') applyTheme('auto');
      });
    }
    $('#theme-toggle').addEventListener('click', toggleTheme);

    // header 搜索触发器
    $('#search-trigger').addEventListener('click', () => openPalette(''));
    $('#search-trigger kbd') && null;

    // 命令面板
    $('#palette-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'palette-overlay') closePalette();
    });
    const pin = $('#palette-input');
    pin.addEventListener('input', () => renderPalette(pin.value));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        paletteMove(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        paletteMove(-1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        paletteEnter();
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#palette-overlay').dataset.open === 'true' ? closePalette() : openPalette($('#hero-input')?.value || '');
      }
      if (e.key === 'Escape') {
        closePalette();
        $('#glossary-pop').dataset.open = 'false';
      }
    });

    // 双击查词
    document.addEventListener('dblclick', (e) => {
      const sel = window.getSelection && window.getSelection();
      const word = sel ? String(sel).trim() : '';
      if (!word || word.length > 40) return;
      if (e.target.closest('input, textarea, .demo-panel, .card-demo, .palette')) return;
      showGlossary(e.clientX, e.clientY, word);
    });
    document.addEventListener('mousedown', (e) => {
      if (!e.target.closest('#glossary-pop')) $('#glossary-pop').dataset.open = 'false';
    });

    // header 吸顶阴影
    const header = $('.site-header');
    const onScroll = () => header.setAttribute('data-stuck', String(window.scrollY > 4));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    bindDemoInteractions();
    window.addEventListener('hashchange', route);
    route();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
