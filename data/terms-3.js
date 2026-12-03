/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "web/hover-effects",
  "platform": "web",
  "zh": "悬停效果（高亮 / 抬起 / 聚光）",
  "en": "Hover Highlight vs. Hover Lift vs. Cursor Spotlight",
  "api": ":hover",
  "tag": "鼠标移上去三种反应：变色、抬起、跟手的光斑",
  "aka": [
   "鼠标悬停态",
   "卡片抬起",
   "聚光灯效果",
   "state layer"
  ],
  "def": "同一个 hover 有三种常见做法：高亮是把底色或文字色轻微变深，最克制；抬起是卡片上移几像素同时加深阴影，暗示「可以点」；光标聚光灯是一团跟着指针走的柔光，暗色卡片上常用来提亮边缘。触屏没有 hover，所以这些效果要用 @media (hover: hover) 包起来，别在手机上留下粘住的悬停态。",
  "phrases": [
   "鼠标移上去变灰的那一行",
   "悬停时卡片往上浮一点的那个",
   "暗色卡片上跟着鼠标的光圈"
  ],
  "parts": [
   {
    "n": "悬停高亮（State layer）",
    "c": ":hover { background-color }",
    "g": "hover 时叠加的半透明底色，通常只变 4–8% 的不透明度，不要整块换色。"
   },
   {
    "n": "悬停抬起（Hover lift）",
    "c": "transform: translateY(-4px) + box-shadow",
    "g": "transform: translateY(-4px) 加更深的阴影，抬起高度要小于卡片间距，否则会撞到上面那张。"
   },
   {
    "n": "光标聚光灯（Cursor spotlight）",
    "c": "radial-gradient(circle at var(--x) var(--y), …)",
    "g": "跟着指针移动的径向渐变，需要用 JS 把 --x / --y 写进 CSS 变量。"
   }
  ],
  "prompt": "给可点击卡片加 hover：用 @media (hover: hover) and (pointer: fine) 包住，效果选一种（高亮 / 上移 4px 加深阴影 / 跟随指针的径向渐变），过渡 150–200ms；同时提供 :focus-visible 的等价视觉反馈，触屏上不要留悬停态。",
  "debug": "排查我的悬停效果：重点看触屏点击后悬停态是否粘住不消失；抬起效果是否被父元素 overflow 裁掉；卡片上移后是否盖住了相邻卡片的点击区；聚光灯是否每帧都触发重排导致卡顿；悬停态与选中态视觉上是否能区分。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": ":hover"
   },
   {
    "k": "CSS",
    "v": "@media (hover: hover)"
   },
   {
    "k": "CSS",
    "v": "radial-gradient(circle at var(--x) var(--y), …)"
   },
   {
    "k": "Magic UI",
    "v": "<MagicCard>"
   },
   {
    "k": "SwiftUI",
    "v": ".onHover(perform:)"
   },
   {
    "k": "AppKit",
    "v": "NSTrackingArea"
   }
  ],
  "rel": [
   "web/card",
   "web/hover-card",
   "web/easing"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/lightbox",
  "platform": "web",
  "zh": "灯箱",
  "en": "Lightbox",
  "api": "<dialog>",
  "tag": "点缩略图，在变暗的页面上放大看图的那层",
  "aka": [
   "图片放大浮层",
   "看图模式",
   "image viewer overlay",
   "photo modal"
  ],
  "def": "灯箱把图片放大到屏幕中央，背后压一层变暗的遮罩，左右箭头用来翻看同一组图。现代实现基本都基于原生 <dialog> 和它的 ::backdrop，这样焦点管理、Esc 关闭和「背后的页面不可操作」都是浏览器免费给的，不用自己写一套。",
  "phrases": [
   "点图片之后全屏变暗看大图",
   "画廊里左右翻的那层",
   "点开会在黑底上放大照片"
  ],
  "parts": [],
  "prompt": "用 <dialog> 实现灯箱：打开时 showModal()，::backdrop 做遮罩，图片居中并限制最大宽高为 90vw/90vh；左右方向键切上一张下一张，Esc 关闭并把焦点还给缩略图；关闭时还原背景滚动。",
  "debug": "排查我的灯箱：重点看打开后背景页面是否还能滚动；焦点是否跑到被遮住的页面上；图片是否拉伸变形；切换图片时是否闪烁或高度跳动；Esc 关闭后焦点是否丢失；手机上双指缩放是否被拦截。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<dialog>"
   },
   {
    "k": "CSS",
    "v": "::backdrop"
   },
   {
    "k": "ARIA",
    "v": "role=\"dialog\" aria-modal=\"true\""
   },
   {
    "k": "JS libs",
    "v": "PhotoSwipe · GLightbox"
   }
  ],
  "rel": [
   "web/scrim",
   "web/dialog-drawer-sheet",
   "web/masonry",
   "web/carousel"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/marquee",
  "platform": "web",
  "zh": "跑马灯",
  "en": "Marquee",
  "api": "animation + @keyframes translateX",
  "tag": "内容自动横向循环滚动，永远滚不完的那一条",
  "aka": [
   "无限滚动条",
   "横向滚动的 logos",
   "ticker",
   "logo carousel"
  ],
  "def": "跑马灯是把内容复制一份、用 CSS transform 无限循环平移，两端再用渐隐遮罩化开。它不需要用户操作，这和轮播正好相反（轮播停着等你翻页）。注意 Windows 里 indeterminate 进度条的样式也叫 marquee，那是另一个东西。",
  "phrases": [
   "一直往左滚的那排 logo",
   "永远滚不完的公告条",
   "自动横向循环的文字"
  ],
  "parts": [
   {
    "n": "两端渐隐（Edge fade）",
    "c": "mask-image: linear-gradient(…)",
    "g": "用 mask-image: linear-gradient(…) 让内容在两端淡出，避免突然被切断。"
   }
  ],
  "prompt": "做跑马灯：把内容复制两份放进同一个 track，用 @keyframes translateX(0 → -50%) 无限循环，两端加 mask-image 渐隐；鼠标悬停时 animation-play-state: paused；prefers-reduced-motion 下停止动画并改成可横向滚动。",
  "debug": "排查我的跑马灯：重点看循环接缝处是否跳一下（复制的宽度必须精确等于原内容宽度）；动画是否在页面不可见时仍在消耗 CPU；悬停暂停是否生效；渐隐遮罩是否把文字裁掉一半；读屏是否会重复朗读两遍内容（第二份应加 aria-hidden）。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "animation + @keyframes translateX"
   },
   {
    "k": "HTML",
    "v": "<marquee>"
   },
   {
    "k": "React",
    "v": "react-fast-marquee"
   },
   {
    "k": "CSS",
    "v": "animation-play-state: paused"
   }
  ],
  "rel": [
   "web/carousel",
   "web/truncation",
   "web/progress-indicators",
   "web/easing",
   "web/text-scramble",
   "web/text-animations",
   "web/number-animations",
   "web/scroll-edge-fade"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/masonry",
  "platform": "web",
  "zh": "瀑布流",
  "en": "Masonry Layout (Pinterest Grid)",
  "api": "columns",
  "tag": "高度不一的卡片按列往下堆，没有对齐的行线",
  "aka": [
   "瀑布流布局",
   "Pinterest 网格",
   "waterfall layout",
   "pinterest grid"
  ],
  "def": "瀑布流把不同高度的卡片塞进若干列，每列各自往下堆，所以横向没有对齐的行线，只有大致均匀的列。中文界面里就叫「瀑布流」。目前最通用的实现是 CSS 多列（columns），新的原生方案 display: grid-lanes 已经在 Safari 26.4 落地。它和便当格的区别是：便当格有严格的轨道对齐，瀑布流没有。",
  "phrases": [
   "Pinterest 那种高低不齐的图墙",
   "图片高度不一样、自动往下堆的列表",
   "按列排、不对齐行的布局"
  ],
  "parts": [
   {
    "n": "堆叠列（Packed column）",
    "c": "columns / grid track",
    "g": "每一列独立往下堆，用 columns 或 grid 轨道实现，卡片需要 break-inside: avoid。"
   }
  ],
  "prompt": "做瀑布流：优先用 CSS 多列（column-count / columns + break-inside: avoid），支持原生时升级到 display: grid-lanes；卡片内容顺序在视觉上是从上到下再换列，如果业务要求「从左到右」的顺序，改用 JS 计算列高分配。",
  "debug": "排查我的瀑布流：重点看第一屏卡片顺序是否和 DOM 顺序不一致（多列是按列排序的）；卡片被拆到两列之间；图片未加载时高度塌陷导致重排；滚动到底部加载更多后列高是否失衡；打印或窄屏下是否变成单列。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "columns"
   },
   {
    "k": "CSS",
    "v": "display: grid-lanes"
   },
   {
    "k": "React",
    "v": "react-masonry-css"
   },
   {
    "k": "CSS",
    "v": "break-inside: avoid"
   }
  ],
  "rel": [
   "web/bento-grid",
   "web/lightbox",
   "web/card"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/multi-select",
  "platform": "web",
  "zh": "多选控件",
  "en": "Multi-select",
  "api": "<select multiple>",
  "tag": "一个控件装多个值：勾选下拉、chip 输入、双栏穿梭",
  "aka": [
   "多选下拉",
   "标签多选",
   "穿梭框",
   "checkbox dropdown",
   "transfer list"
  ],
  "def": "多选控件是一个控件里装多个已选值，它有三张脸：收起时显示「已选 2 项」的勾选下拉、把每个选择变成可删 chip 的搜索型输入、以及左右两栏用箭头搬运条目的穿梭框。三张脸底下的无障碍模式是同一个：原生 <select multiple>，或者 role=\"listbox\" 加 aria-multiselectable=\"true\"，每个选项上带 aria-selected。如果还能现场造新值，那它其实是 tags input。",
  "phrases": [
   "显示已选两项的下拉框",
   "选完变成一个个小标签的输入框",
   "左右两栏用箭头搬运的那个"
  ],
  "parts": [
   {
    "n": "已选摘要（Selected summary）",
    "c": "Select.ValueText",
    "g": "收起状态下显示的「已选 N 项」，不要只显示第一个值让人以为单选。"
   },
   {
    "n": "选项勾选态（Option checkbox）",
    "c": "role=\"option\" aria-selected=\"true\"",
    "g": "列表里每行的勾，必须同时反映在 aria-selected 上，不能只有视觉。"
   },
   {
    "n": "已选 chip 与删除按钮（Token）",
    "c": "TagsInput.Item / TagsInput.ItemDeleteTrigger",
    "g": "每个已选项是一个可单独删除的 chip，删除按钮要有 aria-label。"
   },
   {
    "n": "来源与目标列表（Source / target）",
    "c": "<Transfer dataSource targetKeys>",
    "g": "穿梭框的左右两栏，各自是一个多选 listbox，并标明哪边是「可选」。"
   },
   {
    "n": "搬运按钮（Transfer actions）",
    "c": "Transfer actions",
    "g": "中间那对左右箭头，没有选中项时应禁用而不是静默无效。"
   }
  ],
  "prompt": "实现多选：用原生 <select multiple>，或 role=\"listbox\" + aria-multiselectable=\"true\" + aria-selected；收起态要显示已选数量，chip 形态下每个删除按钮带 aria-label；同时提供「全选」与「清空」；值改变时用 aria-live 播报新增和移除的项。",
  "debug": "排查我的多选：重点看键盘是否能按住 Shift 连选、Ctrl/Cmd 点选；已选数量是否和实际值不同步；chip 删除后列表焦点是否掉到 body；下拉被父容器 overflow 裁掉；表单提交时多选值是否只传了最后一个。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<select multiple>"
   },
   {
    "k": "ARIA",
    "v": "aria-multiselectable=\"true\""
   },
   {
    "k": "ARIA",
    "v": "role=\"option\" aria-selected"
   },
   {
    "k": "Material UI",
    "v": "<Autocomplete multiple>"
   },
   {
    "k": "Ant Design",
    "v": "<Select mode=\"multiple\">"
   },
   {
    "k": "Chakra UI",
    "v": "<Select.Root multiple>"
   },
   {
    "k": "Ant Design",
    "v": "<Transfer targetKeys>"
   },
   {
    "k": "Chakra UI",
    "v": "TagsInput.ItemDeleteTrigger"
   }
  ],
  "rel": [
   "web/combobox",
   "web/switch-checkbox-radio",
   "web/badge-chip-pill",
   "macos/token-field",
   "web/selection-toolbar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/number-animations",
  "platform": "web",
  "zh": "数字动画",
  "en": "Count-Up vs. Odometer vs. Flip Clock",
  "api": "font-variant-numeric: tabular-nums",
  "tag": "数字往上数、逐位滚动、或像机场翻牌那样翻过去",
  "aka": [
   "数字滚动",
   "滚轮计数器",
   "翻牌时钟",
   "count up",
   "odometer"
  ],
  "def": "三种让数字动起来的方式。count-up 是整串数字从 0 跑到目标值，末尾减速；odometer（名字来自汽车里程表）每一位数字在自己的小窗口里上下滚动，股票 App 的价格常用；翻牌时钟是上下两半从中间折下来，像老机场的分牌显示屏。三者都要用 tabular-nums 固定字宽，否则位数变化时整行会左右抖动。",
  "phrases": [
   "首页数字从零往上加的那个效果",
   "价格数字一位一位滚动的",
   "像机场翻牌子那样的时钟"
  ],
  "parts": [
   {
    "n": "数字窗口（Digit window）",
    "c": "overflow: hidden",
    "g": "每一位数字的裁剪窗口，overflow: hidden 只露出当前那一位。"
   },
   {
    "n": "折页轴（Hinge line）",
    "c": "transform-origin",
    "g": "翻牌时钟中间的折线，用 transform-origin 让上半张绕它翻下去。"
   }
  ],
  "prompt": "做数字动画：容器加 font-variant-numeric: tabular-nums 固定字宽；count-up 用 requestAnimationFrame 加缓出并在结束时精确落到目标值；odometer 每位数字一个 overflow: hidden 的窗口做 translateY；翻牌用两半卡片加 transform-origin 的 X 轴翻转；prefers-reduced-motion 下直接显示最终值。",
  "debug": "排查我的数字动画：重点看数字宽度是否随位数变化导致文字左右抖；动画过程中读屏是否把每个中间值都念一遍（应该用 aria-live=\"off\" 并在结束时播报一次）；滚动到视口外是否还在跑动画；小数位是否被四舍五入到错误的精度。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "font-variant-numeric: tabular-nums"
   },
   {
    "k": "NumberFlow",
    "v": "<NumberFlow value={1312} />"
   },
   {
    "k": "CountUp.js",
    "v": "new CountUp('total', 1312)"
   },
   {
    "k": "Odometer",
    "v": "class=\"odometer\""
   },
   {
    "k": "FlipClock.js",
    "v": "flipClock({ parent, face: counter(), theme: theme() })"
   },
   {
    "k": "SwiftUI",
    "v": ".contentTransition(.numericText())"
   }
  ],
  "rel": [
   "web/time-pickers",
   "web/text-animations",
   "web/text-scramble",
   "web/marquee",
   "web/easing",
   "web/spring",
   "web/scroll-effects",
   "macos/stepper"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/otp-input",
  "platform": "web",
  "zh": "验证码输入框",
  "en": "One-Time Code Input (OTP Input)",
  "api": "autocomplete=\"one-time-code\"",
  "tag": "一排分开的小方格，每格填一位验证码",
  "aka": [
   "验证码框",
   "六位数字框",
   "PIN 输入",
   "otp input",
   "verification code"
  ],
  "def": "一排分开的方格，每格只放一位数字（这个位置叫 slot）。打字时光标自动跳到下一格，退格跳回上一格，粘贴整串验证码会一次填满所有格子。视觉上是六个框，实现上最好是「背后一个真正的 input + 上面画六个框」：这样系统短信自动填充、粘贴和读屏才都正常。",
  "phrases": [
   "输验证码那六个小方框",
   "一个数字一格的那个输入框",
   "短信验证码填进去的地方"
  ],
  "parts": [
   {
    "n": "单个格子（Slot）",
    "c": "<InputOTPSlot>",
    "g": "一格的视觉容器，背后应该共用一个 input 的字符位。"
   },
   {
    "n": "当前格（Active slot）",
    "c": "isActive · hasFakeCaret",
    "g": "正在输入的那一格，显示描边和闪烁光标，让用户知道下一步打在哪。"
   },
   {
    "n": "分隔符（Group separator）",
    "c": "<InputOTPSeparator>",
    "g": "六位分成两组时常在中间加一道短横或空隙，只是视觉分隔。"
   }
  ],
  "prompt": "做验证码输入：一个真正的 <input inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\"> 承接输入，上面叠加六个纯视觉格子；输入自动前进、退格回退、整串粘贴自动填满；完整后自动提交或聚焦提交按钮，并给出 aria-live 的进度播报。",
  "debug": "排查我的验证码输入：重点看六个独立 input 是否导致 iOS 短信验证码不自动填充；粘贴时是否只填了一个格子；中文输入法下是否多出字符；填满后是否自动提交两次；读屏是否把六个格子当成六个独立字段逐个念。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "autocomplete=\"one-time-code\""
   },
   {
    "k": "shadcn/ui",
    "v": "<InputOTP maxLength={6}>"
   },
   {
    "k": "HTML",
    "v": "inputmode=\"numeric\""
   },
   {
    "k": "Radix",
    "v": "OneTimePasswordField.Root"
   },
   {
    "k": "Ant Design",
    "v": "<Input.OTP length={6} />"
   },
   {
    "k": "Mantine",
    "v": "<PinInput length={6} oneTimeCode />"
   }
  ],
  "rel": [
   "web/form-field",
   "web/sign-in-form",
   "web/focus-ring-web",
   "macos/insertion-caret",
   "web/time-pickers"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/pagination",
  "platform": "web",
  "zh": "分页",
  "en": "Pagination",
  "api": "<nav aria-label=\"pagination\">",
  "tag": "列表下方那排页码按钮，以及点状的那版页码指示",
  "aka": [
   "翻页器",
   "页码",
   "pager",
   "page numbers"
  ],
  "def": "分页把长列表切成若干页，下面那排数字是页码链接，当前页用 aria-current=\"page\" 标注；数字之间那个「…」是省略指示，表示被折叠掉的中间页。可左右滑动的视图底下那排小圆点是另一个东西——页控制（UIPageControl）。如果列表是滚到底就继续加载，那是无限滚动，和分页是两种策略，不要混着用。",
  "phrases": [
   "列表底下那排 1 2 3 页码",
   "有上一页下一页的那一行",
   "数字中间带省略号的分页条"
  ],
  "parts": [
   {
    "n": "页码链接（Page numbers）",
    "c": "aria-current=\"page\"",
    "g": "每页一个可点链接，当前页带 aria-current=\"page\" 并且不可点。"
   },
   {
    "n": "上一页 / 下一页（Prev / Next）",
    "c": "<PaginationPrevious />",
    "g": "两端的箭头，到边界时应该禁用（aria-disabled）而不是消失。"
   },
   {
    "n": "省略号（Overflow indicator）",
    "c": "<PaginationEllipsis />",
    "g": "折叠的中间页，通常点击后跳到附近一页，不要做成死元素。"
   },
   {
    "n": "页控制圆点（Page control）",
    "c": "UIPageControl",
    "g": "滑动视图底下那排点，只表示位置，不是分页链接。"
   }
  ],
  "prompt": "用 <nav aria-label=\"pagination\"> 包住分页：页码是链接，当前页加 aria-current=\"page\" 并不再链接；上一页下一页在边界处禁用；页数过多时折叠中间页为省略号，但始终保留第一页和最后一页；切换页后把焦点或滚动位置带回列表顶部。",
  "debug": "排查我的分页：重点看切换页后滚动位置是否停在页脚；当前页是否还能点（应该不可点）；省略号是否显示在只有两页的时候；总页数是否把筛选条件算进去；键盘 Tab 是否要经过所有页码（应提供跳页输入）。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<nav aria-label=\"pagination\">"
   },
   {
    "k": "ARIA",
    "v": "aria-current=\"page\""
   },
   {
    "k": "shadcn/ui",
    "v": "<Pagination />"
   },
   {
    "k": "UIKit",
    "v": "UIPageControl"
   },
   {
    "k": "SwiftUI",
    "v": ".tabViewStyle(.page)"
   }
  ],
  "rel": [
   "web/carousel",
   "web/tabs",
   "web/truncation",
   "web/steps",
   "web/data-table"
  ],
  "kind": "panel",
  "hot": 58,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/parallax",
  "platform": "web",
  "zh": "视差滚动",
  "en": "Parallax Scrolling",
  "api": "animation-timeline: scroll()",
  "tag": "背景和前景以不同速度滚动，于是有了深度",
  "aka": [
   "视差效果",
   "背景慢速滚动",
   "parallax",
   "scroll depth"
  ],
  "def": "视差让不同图层以不同速度滚动：背景慢、前景快，滚动时就产生了纵深。现代做法是滚动驱动动画（animation-timeline: scroll()），不需要监听 scroll 事件。如果图片完全不动、只是内容从它上面滑过去，那叫固定背景；如果一个元素停住等别的内容滚过，那是 position: sticky，都不是视差。",
  "phrases": [
   "滚动时背景比文字慢的那个效果",
   "往下滚页面有层次感的首页",
   "背景固定内容在上面滑的"
  ],
  "parts": [
   {
    "n": "背景层（Background layer）",
    "c": "translateZ(-1px) scale(2)",
    "g": "滚得最慢的那层，用 translateZ(-1px) scale(2) 或滚动驱动动画控制位移。"
   },
   {
    "n": "前景层（Foreground layer）",
    "c": "translateZ(0)",
    "g": "正常滚动速度的层，translateZ(0)，内容是主要可读信息。"
   }
  ],
  "prompt": "做视差：优先用 animation-timeline: scroll() 驱动位移，或用 perspective + translateZ 的 3D 分层；位移幅度控制在视口高度的 10–20%，并给背景层加 will-change: transform；prefers-reduced-motion 下取消所有视差，只保留正常滚动。",
  "debug": "排查我的视差：重点看滚动时是否掉帧（应该只用 transform 而不是 background-position）；移动端是否出现背景空白边；iOS Safari 的 background-attachment: fixed 是否失效；低性能设备上是否产生巨大合成层；开启减少动态效果后是否还在位移。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "animation-timeline: scroll()"
   },
   {
    "k": "CSS",
    "v": "perspective + translateZ() + scale()"
   },
   {
    "k": "Motion",
    "v": "useScroll + useTransform"
   },
   {
    "k": "GSAP",
    "v": "ScrollTrigger { scrub: true }"
   },
   {
    "k": "CSS",
    "v": "background-attachment: fixed"
   }
  ],
  "rel": [
   "web/sticky-fixed",
   "web/easing",
   "web/spring",
   "web/scroll-effects"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/pie-donut-chart",
  "platform": "web",
  "zh": "饼图 / 环形图",
  "en": "Pie Chart vs. Donut Chart",
  "api": "SectorMark",
  "tag": "一个圆切成几块，或者中间挖个洞的同一张图",
  "aka": [
   "甜甜圈图",
   "圆环图",
   "doughnut chart",
   "ring chart"
  ],
  "def": "两者都表示「部分占整体的比例」，饼图是一个整圆切成扇区，环形图是同一个圆中间挖空；那个洞通常用来放总数，或者放指针悬停那一块的数值。扇区之间留 1–2° 的细缝可以让相邻色块不糊在一起。它不是仪表盘（半圆加指针只显示一个读数），也不是进度环（一个值从 0 填到满）。",
  "phrases": [
   "圆被切成几块的图",
   "中间有个洞的占比图",
   "显示流量来源的圆形图表"
  ],
  "parts": [
   {
    "n": "扇区（Slice）",
    "c": "SectorMark",
    "g": "一个数据分类对应的弧形块，角度与数值成比例。"
   },
   {
    "n": "中心标签（Center label）",
    "c": "",
    "g": "环形图中间那块文字，通常放总计或当前悬停项的数值。"
   },
   {
    "n": "扇区间隙（Slice gap）",
    "c": "paddingAngle",
    "g": "相邻扇区之间的 1–2° 缝隙（paddingAngle），避免色块粘连。"
   },
   {
    "n": "图例（Legend）",
    "c": "",
    "g": "颜色与分类的对应表，必须同时给出具体数值，不能只靠颜色。"
   }
  ],
  "prompt": "画饼图或环形图：用 conic-gradient 或图表库的 SectorMark/doughnut；扇区之间留 1–2° 间隙，环形图中心放总计；分类超过 6 个时合并成「其他」；每个扇区要有可读的数值标签或表格替代，不要把文字直接塞进小扇区。",
  "debug": "排查我的饼图：重点看分类太多导致小扇区完全看不见；颜色是唯一的区分手段（需要图案或直接标注）；环形图中心文字在小屏上溢出；扇区顺序是否按大小排列；深色模式下相邻色块的对比度不足。现象是：",
  "code": [
   {
    "k": "Swift Charts",
    "v": "SectorMark"
   },
   {
    "k": "Chart.js",
    "v": "type: 'doughnut'"
   },
   {
    "k": "Recharts",
    "v": "<Pie innerRadius paddingAngle>"
   },
   {
    "k": "Material UI",
    "v": "<PieChart>"
   },
   {
    "k": "CSS",
    "v": "conic-gradient()"
   }
  ],
  "rel": [
   "web/progress-indicators",
   "macos/level-indicator",
   "web/data-table",
   "web/bento-grid"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/popover-dropdown-tooltip",
  "platform": "web",
  "zh": "气泡卡片 / 下拉菜单 / 文字提示",
  "en": "Popover vs. Dropdown Menu vs. Tooltip",
  "api": "popover",
  "tag": "三种锚定在控件旁的浮层，触发方式、内容和关闭规则都不同",
  "aka": [
   "弹层",
   "下拉菜单",
   "工具提示",
   "popover",
   "dropdown"
  ],
  "def": "三者都贴在某个控件旁边浮出来，区别在干什么。Popover：点击触发，里面可以放任意内容（表单、富文本、操作面板），点外部关闭。Dropdown menu：点击触发，里面是一列可执行的动作，用方向键在菜单项间移动。Tooltip：悬停或聚焦触发，只有一句纯文本说明，鼠标移开就消失，里面不能放按钮。选错类型最典型的症状是「提示气泡里放了链接却点不到」。",
  "phrases": [
   "点按钮在旁边弹出来的小面板",
   "鼠标悬停出现的一行说明",
   "点了右对齐的那列操作菜单"
  ],
  "parts": [
   {
    "n": "锚点（Anchor）",
    "c": "popovertarget",
    "g": "浮层依附的控件，浮层关闭后焦点必须回到它身上。"
   },
   {
    "n": "浮层箭头（Arrow）",
    "c": "role=\"menuitem\"",
    "g": "指向锚点的小三角，位置会随浮层翻转而移动，纯装饰要 aria-hidden。"
   },
   {
    "n": "浮层内容（Content surface）",
    "c": "Tooltip.Arrow",
    "g": "内容区本体，需要 role 区分：菜单用 menu，纯说明用 tooltip，其他用 dialog。"
   }
  ],
  "prompt": "按用途选浮层：点击展开任意内容用 popover（点外部或 Esc 关闭），一列动作要支持方向键用 role=\"menu\"，纯说明文字用 role=\"tooltip\" 且不能包含交互元素；三种都要锚定在触发控件上、贴边时自动翻转，并在关闭后把焦点还给触发器。",
  "debug": "排查我的浮层：重点看浮层是否被父元素的 overflow: hidden 或 transform 裁掉；贴到视口边缘时是否翻转或收缩；点击浮层内部是否被当成外部点击而关闭；tooltip 里放了链接导致点不到；Esc 关闭后焦点是否回到锚点。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "popover"
   },
   {
    "k": "ARIA",
    "v": "role=\"tooltip\""
   },
   {
    "k": "ARIA",
    "v": "role=\"menu\""
   },
   {
    "k": "Radix",
    "v": "Popover"
   },
   {
    "k": "Radix",
    "v": "DropdownMenu"
   },
   {
    "k": "Radix",
    "v": "Tooltip"
   }
  ],
  "rel": [
   "web/dialog-drawer-sheet",
   "web/hover-card",
   "macos/context-menu",
   "macos/popover",
   "web/date-picker",
   "web/chat-bubble",
   "web/waffle-menu",
   "web/product-tour",
   "web/cascading-menus",
   "web/account-menu",
   "web/selection-toolbar"
  ],
  "kind": "panel",
  "hot": 92,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/product-tour",
  "platform": "web",
  "zh": "新手引导",
  "en": "Product Tour (Coach Marks)",
  "api": "<Tour>",
  "tag": "首次使用时把页面压暗，一次照亮一个按钮逐步讲解",
  "aka": [
   "引导蒙层",
   "聚光灯引导",
   "coach marks",
   "onboarding tour"
  ],
  "def": "新手引导在用户第一次进入时把页面压暗，用一个挖空的高亮区依次照亮关键控件，旁边跟一张说明卡，讲完一步点「下一步」进入下一步。它和提示点（一个小圆点，点开才是说明）不同：引导是主动推给你的流程。能做好引导的前提是动作真的被简化过——如果产品需要六步引导才能用，问题在界面本身。",
  "phrases": [
   "第一次进来一步步教你的那个蒙层",
   "聚焦某个按钮的引导气泡",
   "有下一步下一步的教程"
  ],
  "parts": [
   {
    "n": "高亮挖空（Spotlight）",
    "c": "stagePadding, stageRadius (driver.js)",
    "g": "被照亮的目标区域，用超大 box-shadow 挖空蒙层实现，而不是真的做一层遮罩。"
   },
   {
    "n": "引导气泡（Tour bubble）",
    "c": "steps[].popover (driver.js)",
    "g": "带小箭头指向目标的说明气泡，由应用在切换步骤时打开，不跟随鼠标；它停在那里直到进入下一步。"
   },
   {
    "n": "步骤计数（Step counter）",
    "c": "showProgress (driver.js)",
    "g": "角落里的「2 / 4」或一排小圆点，告诉用户还剩几步；库不同表现不同，是同一个部件。"
   },
   {
    "n": "信标点（Beacon）",
    "c": "CoachmarkBeacon (Carbon for IBM Products)",
    "g": "圈住按钮、会扩散淡出的那个圆点，意思是「点这里」；别和表示「在线」的状态点 ping 混用。"
   }
  ],
  "prompt": "做新手引导：用一层全屏蒙层加目标元素的超大 box-shadow 挖出高亮区，说明卡锚定在目标旁并自动避开视口边缘；提供「跳过」和步骤计数（2/5）；每步把焦点移到说明卡，Esc 可退出；退出后记住状态不要每次登录都弹。",
  "debug": "排查我的引导：重点看目标元素滚动后高亮区是否跟丢；弹窗里再弹引导导致层级错乱；跳过之后是否还会再次自动弹出；步骤卡挡住了它正在讲解的那个按钮；引导过程中用户点击蒙层是否意外触发了背后元素。现象是：",
  "code": [
   {
    "k": "Ant Design",
    "v": "<Tour>"
   },
   {
    "k": "driver.js",
    "v": "driver()"
   },
   {
    "k": "react-joyride",
    "v": "<Joyride>"
   },
   {
    "k": "Shepherd",
    "v": "new Shepherd.Tour()"
   },
   {
    "k": "Intro.js",
    "v": "introJs.tour()"
   },
   {
    "k": "SwiftUI",
    "v": ".popoverTip(_:arrowEdge:action:)"
   }
  ],
  "rel": [
   "web/scrim",
   "web/popover-dropdown-tooltip",
   "web/steps",
   "web/status-dot",
   "web/dialog-drawer-sheet"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/progress-indicators",
  "platform": "web",
  "zh": "进度环 / 加载动画 / 进度条",
  "en": "Progress Ring vs. Spinner vs. Progress Bar",
  "api": "<progress>",
  "tag": "转圈代表等，进度环和进度条能看出完成了多少",
  "aka": [
   "加载动画",
   "转圈",
   "进度条",
   "spinner",
   "loading indicator"
  ],
  "def": "三者都是「还没好」的信号，但知道的信息量不同。spinner 是不确定进度，只能表示「在跑」；进度条和进度环是确定进度，能看出还剩多少。规则很简单：能量化就用条或环，不能量化才用转圈。如果等待超过一秒还没有任何反馈，用户会以为点击没生效。",
  "phrases": [
   "转圈圈的那个加载动画",
   "一条慢慢变长的进度条",
   "画到一半就停住的圆环"
  ],
  "parts": [
   {
    "n": "不确定进度（Indeterminate）",
    "c": "role=\"progressbar\"",
    "g": "spinner 或滑动的条，表示在忙但不知道还要多久。"
   },
   {
    "n": "确定进度环（Progress ring）",
    "c": "aria-valuenow",
    "g": "用 conic-gradient 或 stroke-dasharray 画到具体百分比，中心可以放数字。"
   },
   {
    "n": "进度条（Progress bar）",
    "c": "<progress>",
    "g": "水平填充条，需要 aria-valuenow / aria-valuemin / aria-valuemax。"
   },
   {
    "n": "进度轨道（Progress track）",
    "c": "<progress>",
    "g": "环或条背后没填满的那段底槽，画出完整量程；没有它，填充到哪儿就没有参照。"
   },
   {
    "n": "百分比标签（Percentage label）",
    "c": "aria-valuenow",
    "g": "进度旁边或环里的那个数字，和 aria-valuenow 保持同一个值，别只在视觉上画个字。"
   }
  ],
  "prompt": "加载反馈分两种：能量化进度时用 progress 条或环并设置 aria-valuenow；无法量化才用 spinner，并加 aria-label=\"加载中\"；超过 300ms 才显示加载态避免闪一下，超过 10 秒给取消入口或说明预计时间。",
  "debug": "排查我的加载指示：重点看加载完成后是否残留一个看不见的 spinner 仍在 aria-live 播报；进度是否从 99% 卡住不动；进度条回退（100% 之后回到 40%）是否让用户困惑；spinner 是否在深色背景下不可见；环形进度是否用 CSS 变量拼错导致永远满圈。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<progress>"
   },
   {
    "k": "SwiftUI",
    "v": "ProgressView"
   },
   {
    "k": "ARIA",
    "v": "role=\"progressbar\""
   },
   {
    "k": "ARIA",
    "v": "aria-valuenow"
   }
  ],
  "rel": [
   "web/skeleton-spinner",
   "web/marquee",
   "web/steps",
   "web/status-dot",
   "web/timeline",
   "web/pie-donut-chart"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/resize-handle",
  "platform": "web",
  "zh": "缩放手柄",
  "en": "Resize Handle (Size Grip)",
  "api": "resize",
  "tag": "输入框右下角那三条斜线，拖它可以把框拉大",
  "aka": [
   "拖拽放大角标",
   "文本框右下角的三条线",
   "size grip",
   "resize corner"
  ],
  "def": "缩放手柄是控件右下角那三条斜线，表示「这个框可以拉大」，拖动它改变的是宽高而不是位置。文本输入框上一般由 CSS 的 resize 属性免费提供，也可以关掉换成自绘手柄。它和单元格右下角的填充柄不一样：填充柄是把内容复制到相邻单元格，缩放手柄只改尺寸。",
  "phrases": [
   "文本框右下角三条斜线",
   "可以拖动改大小的角标",
   "输入框能拉大是通过那个角"
  ],
  "parts": [
   {
    "n": "手柄（Grip）",
    "c": "::-webkit-resizer",
    "g": "三条斜线或小三角，拖动时改尺寸；触屏上要放大命中区域到 24px 以上。"
   }
  ],
  "prompt": "需要可调整大小的输入框时，先用原生 resize: vertical / both（配合 min-height、max-height 限制）；自绘手柄要给出 24px 以上的触摸命中区、cursor: nwse-resize，并支持键盘方向键调整尺寸；默认不建议让多行文本框可以横竖自由缩放。",
  "debug": "排查我的缩放手柄：重点看放大后是否撑破布局导致出现横向滚动条；resize 是否把整页栅格挤歪（应该限制 max-width）；手柄在暗色主题下是否看不见；触摸屏上是否几乎点不中；被拖到超过容器后是否再也拖不回来。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "resize"
   },
   {
    "k": "CSS",
    "v": "::-webkit-resizer"
   },
   {
    "k": "HTML",
    "v": "<textarea>"
   },
   {
    "k": "CSS",
    "v": "field-sizing: content"
   }
  ],
  "rel": [
   "web/form-field",
   "web/drag-and-drop"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/scrim",
  "platform": "web",
  "zh": "遮罩层",
  "en": "Scrim (Backdrop / Overlay)",
  "api": "::backdrop",
  "tag": "弹层背后那层半透明黑，用来把背景压下去",
  "aka": [
   "蒙层",
   "背景遮罩",
   "backdrop",
   "modal overlay"
  ],
  "def": "遮罩是浮层与背后页面之间那层半透明的整片覆盖：它降低背景对比度、防止误点背后的内容，并让当前这一层看起来是「最前面」。原生 <dialog> 通过 ::backdrop 伪元素提供这一层，不需要自己写 div。点遮罩关闭浮层是常见约定，但要能分清「点遮罩关闭」和「点到浮层内部」——这取决于遮罩与面板是不是同一个元素。",
  "phrases": [
   "弹窗后面变暗的那一层",
   "点一下就把弹窗关掉的黑色区域",
   "让背景虚化的那层"
  ],
  "parts": [
   {
    "n": "变暗层（Dim layer）",
    "c": "::backdrop",
    "g": "rgba(0,0,0,.4) 上下的半透明覆盖，深色模式下要反着调亮而不是加深。"
   },
   {
    "n": "背景模糊（Backdrop blur）",
    "c": "backdrop-filter",
    "g": "backdrop-filter: blur() 让背后的页面失焦，注意性能和低端设备上的降级。"
   },
   {
    "n": "轻关闭区（Light-dismiss area）",
    "c": "HTMLDialogElement.close()",
    "g": "点击遮罩即关闭浮层的区域，但点击浮层内部不能触发它。"
   }
  ],
  "prompt": "模态浮层用原生 <dialog>，遮罩交给 ::backdrop，不要另外造一个绝对定位的 div；遮罩颜色用 rgba(0,0,0,.4) 左右，深色模式单独调整；点击遮罩关闭浮层（判断 e.target === dialog），但点击面板内部不关闭；浮层打开时锁定背景滚动。",
  "debug": "排查我的遮罩：重点看点击面板内部是否也把浮层关掉了；遮罩出现时背景是否还能滚动；遮罩层数叠加是否越叠越黑；遮罩的 z-index 是否低于某些 sticky 元素导致它们浮在上面；::backdrop 的动画在关闭时是否被立刻移除。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "::backdrop"
   },
   {
    "k": "HTML",
    "v": "<dialog>"
   },
   {
    "k": "CSS",
    "v": "backdrop-filter"
   }
  ],
  "rel": [
   "web/dialog-drawer-sheet",
   "web/popover-dropdown-tooltip",
   "macos/vibrancy",
   "web/lightbox",
   "web/hamburger-menu",
   "web/product-tour"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 }
]
);
