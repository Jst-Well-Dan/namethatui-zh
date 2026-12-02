/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "web/comparison-slider",
  "platform": "web",
  "zh": "前后对比滑块",
  "en": "Comparison Slider (Before-and-After)",
  "api": "role=\"slider\" + aria-valuenow",
  "tag": "两张图叠在同一处，中间一条可以左右拖的分界线",
  "aka": [
   "修图前后对比",
   "对比拖拽条",
   "before after slider",
   "curtain slider"
  ],
  "def": "两张同尺寸的图片叠在同一个位置，上面那张用 clip-path 按分界线裁掉一部分，拖动中间那颗圆钮就能把一张擦掉露出另一张：修图前后、改版前后、地图今昔。点任意一侧分界线会跳过去，方向键可以微调。它不是轮播（那是整张整张地换），也不是选数值的滑块——虽然它借用了 slider 这个角色。",
  "phrases": [
   "修图前后那张可以拖的对比图",
   "中间有条线能左右拉的图片",
   "拖动就能看到改版前后的效果"
  ],
  "parts": [
   {
    "n": "分界线（Divider line）",
    "c": "clip-path: inset(…)",
    "g": "那条 1–2px 的竖线，位置由 clip-path: inset() 的百分比决定。"
   },
   {
    "n": "拖拽手柄（Drag handle）",
    "c": "role=\"slider\"",
    "g": "线中间那颗圆钮，role=\"slider\" 加 aria-valuenow，键盘左右键也能移动。"
   }
  ],
  "prompt": "做前后对比滑块：两张图同尺寸绝对定位叠放，上层用 clip-path: inset(0 0 0 X%) 按比例裁剪，拖动中间手柄或点击任意一侧更新 X；手柄用 role=\"slider\" 和 aria-valuenow/aria-valuetext，支持左右方向键每次移动 2%。",
  "debug": "排查我的对比滑块：重点看拖动时页面是否跟着滚动（需要 touch-action: none 或 preventDefault）；上层图片是否因为懒加载在裁剪后露白；键盘方向键是否完全失效；图片比例不同时是否被拉伸；拖动到边缘时手柄是否跑出容器。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "role=\"slider\" + aria-valuenow"
   },
   {
    "k": "CSS",
    "v": "clip-path: inset(0 48% 0 0)"
   },
   {
    "k": "react-compare-slider",
    "v": "<ReactCompareSlider itemOne={…} itemTwo={…} />"
   },
   {
    "k": "img-comparison-slider",
    "v": "<img-comparison-slider>"
   }
  ],
  "rel": [
   "web/carousel",
   "macos/slider",
   "web/drag-and-drop",
   "macos/split-view"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/data-table",
  "platform": "web",
  "zh": "数据表格",
  "en": "Data Table (Table View)",
  "api": "<table>",
  "tag": "一行一条记录、一列一个字段，点表头能排序",
  "aka": [
   "数据网格",
   "可排序表格",
   "data grid",
   "table view"
  ],
  "def": "数据表格把记录排成行、字段排成列，最上面是列名组成的表头；点列名按该列排序，旁边的小箭头说明按哪列、哪个方向排。很多还会加斑马纹、勾选列和可拖动的列宽分隔线。它不是电子表格（单元格里不能直接输入），也不是大纲视图（行不能嵌套）。",
  "phrases": [
   "一行一行的数据表",
   "点表头就能排序的列表",
   "有勾选框的表格"
  ],
  "parts": [
   {
    "n": "全选复选框（Select-all checkbox）",
    "c": "HTMLInputElement.indeterminate",
    "g": "表头那个勾，部分选中时要显示 indeterminate 状态而不是半勾。"
   },
   {
    "n": "列宽调整柄（Column resize handle）",
    "c": "header.getResizeHandler()",
    "g": "表头右侧那条看不见的竖线，拖它改列宽。"
   },
   {
    "n": "排序指示（Sort indicator）",
    "c": "aria-sort=\"ascending\"",
    "g": "列名旁的小箭头，标明当前排序方式；同时用 aria-sort 告诉读屏。"
   },
   {
    "n": "选中行（Selected row）",
    "c": "aria-selected=\"true\"",
    "g": "被勾选的行，用淡底色高亮，并在行上设 aria-selected。"
   },
   {
    "n": "斑马纹（Zebra stripes）",
    "c": "usesAlternatingRowBackgroundColors",
    "g": "隔行换色，只在列多、行宽时才有必要，否则反而增加噪音。"
   }
  ],
  "prompt": "用 <table> 做数据表格：thead 里放列名按钮做排序，排序状态写在 th 的 aria-sort 上；勾选列用原生 checkbox 并处理表头的 indeterminate；列宽用可拖拽的 resizer；行数多时做虚拟滚动或分页，不要一次渲染上千行。",
  "debug": "排查我的数据表格：重点看排序后 aria-sort 是否还停在旧列；全选在部分选中时是否没有 indeterminate；固定表头与横向滚动是否错位；拖拽列宽时是否有文字选中；行高在被截断后是否不一致；分页切换后选中状态是否被意外清空。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<table>"
   },
   {
    "k": "AppKit",
    "v": "NSTableView"
   },
   {
    "k": "SwiftUI",
    "v": "Table(_:selection:sortOrder:columns:)"
   },
   {
    "k": "ARIA",
    "v": "aria-sort=\"descending\""
   },
   {
    "k": "shadcn/ui",
    "v": "<Table>"
   },
   {
    "k": "Material UI",
    "v": "<DataGrid>"
   }
  ],
  "rel": [
   "web/pagination",
   "macos/outline-view",
   "macos/column-view",
   "web/bento-grid",
   "web/pie-donut-chart",
   "macos/rule-editor",
   "web/selection-toolbar"
  ],
  "kind": "panel",
  "hot": 72,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/date-picker",
  "platform": "web",
  "zh": "日期选择器",
  "en": "Date Picker",
  "api": "<input type=\"date\">",
  "tag": "点日期输入框弹出来的那个小日历",
  "aka": [
   "日历弹层",
   "日期选择弹窗",
   "calendar popup",
   "date range picker"
  ],
  "def": "日期选择器是「输入框 + 浮出的月历」：输入框是触发器，浮在上面的那块是日历弹层，里面的日期格子是一个 role=\"grid\"，被选中的那天带 aria-selected。选两个端点就变成日期区间选择器：首尾两天是区间起点和终点，中间那段淡色条是区间跨度（不是单独的选中日）。原生 input type=\"date\" 自带系统日历，需要自绘时才用组件库。",
  "phrases": [
   "点一下弹出来日历的那个输入框",
   "选开始和结束日期的那种",
   "中间有一条浅色带子的日历"
  ],
  "parts": [
   {
    "n": "上 / 下月按钮（Prev / Next）",
    "c": "button_previous / button_next",
    "g": "月历顶部的翻页箭头，跨年时要正确进位，并且有 aria-label。"
   },
   {
    "n": "区间起止日（Range start / end）",
    "c": "range_start / range_end",
    "g": "被选中的第一天和最后一天，两端要各有半边的圆角以衔接中间带。"
   },
   {
    "n": "区间中段（In-range span）",
    "c": "range_middle",
    "g": "首尾之间那段淡色底，只是视觉提示，不应被读屏当成分散选中的多天。"
   },
   {
    "n": "今天标记（Today）",
    "c": "today",
    "g": "当前日期的细框或小点，用来定位，不等于「已选中」。"
   }
  ],
  "prompt": "优先用原生 <input type=\"date\">（必要时调用 showPicker()）；需要自定义时，日期网格用 role=\"grid\"，选中日加 aria-selected，日历弹层用 role=\"dialog\" 并在关闭后把焦点还给输入框；区间选择要区分 range_start / range_middle / range_end 三种状态，并支持键盘方向键移动。",
  "debug": "排查我的日期选择器：重点看时区是否让「今天」偏了一天；键盘能否用方向键在日期间移动、PageUp/PageDown 翻月；选择区间后读屏是否把中间的每一天都念一遍；移动端是否同时弹出系统键盘和自绘日历；关闭弹层后焦点是否丢失。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<input type=\"date\">"
   },
   {
    "k": "React",
    "v": "<DayPicker mode=\"range\" />"
   },
   {
    "k": "Web API",
    "v": "input.showPicker()"
   },
   {
    "k": "ARIA",
    "v": "role=\"grid\""
   },
   {
    "k": "SwiftUI",
    "v": ".datePickerStyle(.graphical)"
   }
  ],
  "rel": [
   "web/form-field",
   "web/popover-dropdown-tooltip",
   "web/combobox",
   "web/time-pickers"
  ],
  "kind": "panel",
  "hot": 64,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/dialog-drawer-sheet",
  "platform": "web",
  "zh": "模态框 / 抽屉 / 底部面板",
  "en": "Modal Dialog vs. Drawer vs. Sheet",
  "api": "<dialog>",
  "tag": "三种浮层：居中挡屏、贴边滑出、底部升起",
  "aka": [
   "弹窗",
   "侧边抽屉",
   "底部弹出面板",
   "modal",
   "slide-over"
  ],
  "def": "三者都是覆盖在页面之上的浮层，区别在位置和用途：模态框居中、会挡住底下的界面，适合一次简短决定或专注的小任务；抽屉从侧边滑出，保留更多页面上下文，适合边看边改；底部面板也贴边，多从下方升起，用于紧凑操作或移动端。三者只要是模态的，就都必须有明确的关闭方式，并把焦点关在浮层内部。",
  "phrases": [
   "点了按钮之后弹出来的那个框",
   "从右边滑出来的编辑面板",
   "手机从下方升上来的小面板"
  ],
  "parts": [
   {
    "n": "浮层面板（Modal surface）",
    "c": "<dialog>",
    "g": "承载内容的那块面板，用 <dialog> 或 role=\"dialog\"，并给出 aria-modal 与标题。"
   },
   {
    "n": "遮罩（Scrim）",
    "c": "::backdrop",
    "g": "面板与页面之间那层半透明，点击它关闭浮层，对读屏应隐藏。"
   }
  ],
  "prompt": "用 <dialog> 和 showModal() 实现模态浮层：打开时把焦点移到面板内第一个可聚焦元素，Tab 循环限制在面板内，Esc 关闭并把焦点还给触发按钮；遮罩用 ::backdrop；按场景选择居中模态框、侧边抽屉或底部面板，不要给同一个动作同时提供三种入口。",
  "debug": "排查我的模态浮层：重点看打开后焦点是否仍在背后的页面上；Tab 是否跑出了面板；关闭后焦点是否回到触发按钮；页面是否被背景滚动带走（需要锁 body overflow）；多个浮层叠加时 Esc 是否一次全关；::backdrop 是否在动画结束后才消失。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<dialog>"
   },
   {
    "k": "HTML",
    "v": "HTMLDialogElement.showModal()"
   },
   {
    "k": "ARIA",
    "v": "role=\"dialog\""
   },
   {
    "k": "Radix",
    "v": "Dialog"
   },
   {
    "k": "shadcn/ui",
    "v": "Sheet"
   }
  ],
  "rel": [
   "web/scrim",
   "web/popover-dropdown-tooltip",
   "macos/sheet",
   "macos/sidebar",
   "web/lightbox",
   "web/hamburger-menu",
   "web/alert-callout-banner",
   "web/bottom-navigation",
   "web/product-tour"
  ],
  "kind": "panel",
  "hot": 96,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/divider",
  "platform": "web",
  "zh": "分隔线",
  "en": "Divider vs. Separator vs. Rule",
  "api": "<hr>",
  "tag": "同一条细线，可能是话题分隔、控件分组，也可能只是装饰",
  "aka": [
   "分割线",
   "横线",
   "separator",
   "horizontal rule"
  ],
  "def": "同一条细线，有三种身份。水平分割线（hr）标记内容里的话题切换，HTML 里就是 <hr>，自带语义。分隔符（separator）用来分开成组的控件或区域，没有对应的原生元素时用 role=\"separator\"。如果这条线纯粹是视觉装饰，那就该写成 CSS 边框，屏幕阅读器不该把它读成一个元素。",
  "phrases": [
   "文章中间那条换话题的横线",
   "把两个按钮组分隔开的竖线",
   "只是好看的那条细线"
  ],
  "parts": [
   {
    "n": "话题分隔（Horizontal rule）",
    "c": "<hr>",
    "g": "文章里换话题用的 <hr>，自带语义，不要为了样式去掉它再自己画一条 div。"
   },
   {
    "n": "语义分隔符（Semantic separator）",
    "c": "role=\"separator\"",
    "g": "分隔控件组时用 role=\"separator\"，垂直分隔时补上 aria-orientation=\"vertical\"。"
   },
   {
    "n": "装饰性边框（Decorative border）",
    "c": "border-block-start",
    "g": "纯视觉的线应该写成 border，不进入无障碍树，也不该占用 Tab 顺序。"
   },
   {
    "n": "macOS 分隔与菜单分隔项",
    "c": "Divider / NSMenuItem.separator()",
    "g": "SwiftUI 的 Divider 和 AppKit 里 NSMenuItem.separator() 是同样的东西，只是平台不同。"
   }
  ],
  "prompt": "按语义挑分隔线：内容话题切换用 <hr>；分隔成组控件用 role=\"separator\"（垂直时加 aria-orientation）；纯装饰用 CSS border，不要额外加 div 或让它可聚焦。",
  "debug": "排查我的分隔线：重点看是否用 div 画线却没有任何语义或语义过度（装饰线被读屏念成「分隔符」）；hr 是否被全局 CSS 清掉了 margin 导致紧贴文字；垂直分隔符是否漏了 aria-orientation；深色主题下分隔线对比度是否低到看不见。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<hr>"
   },
   {
    "k": "ARIA",
    "v": "role=\"separator\""
   },
   {
    "k": "CSS",
    "v": "border-block-start"
   },
   {
    "k": "SwiftUI",
    "v": "Divider"
   },
   {
    "k": "AppKit",
    "v": "NSMenuItem.separator()"
   }
  ],
  "rel": [
   "macos/menu-bar",
   "macos/context-menu",
   "macos/split-view",
   "web/three-dots",
   "web/sign-in-form"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/drag-and-drop",
  "platform": "web",
  "zh": "拖放",
  "en": "Drag & Drop",
  "api": "ondrop",
  "tag": "抓住一个东西拖到别处放下，中途有手柄、预览和落脚提示",
  "aka": [
   "拖拽",
   "拖动排序",
   "drag",
   "drop",
   "sortable"
  ],
  "def": "拖放让用户直接把对象搬到另一个位置。组成它的是一套提示：拖拽手柄告诉用户从哪儿抓，跟随指针的半透明预览告诉你正在搬什么，插入线或高亮的目标区提前告诉你松手会落在哪。选中对象四周那八个小方块是缩放手柄，改变大小而不是移动位置。键盘用户需要另一条等价路径（上移/下移按钮或方向键），这不是可选项。",
  "phrases": [
   "可以拖动排序的列表",
   "按住能拖到别的位置的卡片",
   "拖动时出现一条插入线的那个"
  ],
  "parts": [
   {
    "n": "拖拽手柄（Drag handle）",
    "c": "draggable=\"true\"",
    "g": "行首那几道点或图标，只有它响应拖动，这样行内其他控件还能正常点击。"
   },
   {
    "n": "缩放手柄（Resize handles）",
    "c": "pointer events",
    "g": "选中框四角和边上的小方块，拖它改的是尺寸，不是位置。"
   },
   {
    "n": "插入指示线（Insertion line）",
    "c": "ondragover",
    "g": "拖动过程中出现在两行之间的横线，明确告诉你会插在哪里。"
   },
   {
    "n": "目标高亮（Drop-target highlight）",
    "c": "ondragover",
    "g": "当落点是整块区域（比如文件夹）时，用底色高亮代替插入线。"
   },
   {
    "n": "拖拽预览（Drag preview）",
    "c": "DataTransfer.setDragImage()",
    "g": "跟着指针走的那张半透明缩略图，用 setDragImage 或自绘浮层实现。"
   }
  ],
  "prompt": "实现拖放排序：用 pointer events 自行控制（或 dnd-kit），拖动只从明确的手柄开始，跟随指针显示半透明预览，目标位置显示插入线或高亮；拖动时禁止文本选中并锁定滚动；同时提供键盘可用的上移/下移或方向键移动，并在拖动结束后用 aria-live 播报新位置。",
  "debug": "排查我的拖放：重点看拖动时是否选中了页面文字；滚动容器内拖动时是否边缘不自动滚动；放置后列表是否跳一下（应该用 transform 而不是重排）；触屏上是否和页面滚动抢手势；键盘用户是否完全无法排序；拖到列表末尾时插入线是否错位。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "ondrop"
   },
   {
    "k": "HTML",
    "v": "ondragover"
   },
   {
    "k": "HTML",
    "v": "draggable=\"true\""
   },
   {
    "k": "ARIA",
    "v": "aria-grabbed"
   },
   {
    "k": "dnd-kit",
    "v": "@dnd-kit/core"
   }
  ],
  "rel": [
   "macos/split-view",
   "web/focus-ring-web",
   "web/three-dots",
   "web/bento-grid",
   "web/resize-handle",
   "web/comparison-slider"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/easing",
  "platform": "web",
  "zh": "缓动函数（时间曲线）",
  "en": "Easing (Timing Function)",
  "api": "transition-timing-function",
  "tag": "动画的速度曲线，决定动起来是顺滑还是机械",
  "aka": [
   "动效曲线",
   "贝塞尔曲线",
   "timing function",
   "easing curve"
  ],
  "def": "缓动曲线描述动画速度随时间怎么变。线性是匀速，看起来最机械；ease-out 起步快、落地轻，是元素进入视野的默认选择；ease-in-out 是 S 形曲线，界面里大部分状态切换都用它。cubic-bezier() 里那四个数字，就是这条曲线上两个控制点的坐标。",
  "phrases": [
   "让动画看起来不那么生硬的那个参数",
   "元素出现时慢慢停下来的感觉",
   "cubic-bezier 那四个数字"
  ],
  "parts": [
   {
    "n": "时间曲线（Timing curve）",
    "c": "cubic-bezier(x1, y1, x2, y2)",
    "g": "cubic-bezier(x1, y1, x2, y2)，两个控制点的横坐标必须在 0–1 之间，纵坐标可以超出以产生回弹。"
   }
  ],
  "prompt": "动效统一使用缓动曲线而不是 linear：进入与出现用 ease-out（cubic-bezier(0.16, 1, 0.3, 1)），离开用 ease-in，位置切换用 ease-in-out（cubic-bezier(0.4, 0, 0.2, 1)）；时长控制在 150–300ms，并在 prefers-reduced-motion 下关掉。",
  "debug": "排查我的动效：重点看是否全都用了 linear 显得生硬；时长是否超过 400ms 让人等；属性是否动了 width/height/top 而不是 transform/opacity 导致掉帧；缓动曲线是否让元素在结束前「弹过头」遮住内容；prefers-reduced-motion 是否完全没处理。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "transition-timing-function"
   },
   {
    "k": "CSS",
    "v": "cubic-bezier(.4, 0, .2, 1)"
   },
   {
    "k": "CSS",
    "v": "linear(…)"
   },
   {
    "k": "Motion",
    "v": "transition={{ ease: \"easeInOut\" }}"
   }
  ],
  "rel": [
   "web/spring",
   "web/marquee",
   "web/parallax",
   "web/hover-effects",
   "web/number-animations"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/empty-state",
  "platform": "web",
  "zh": "空状态",
  "en": "Empty State",
  "api": "<section>",
  "tag": "没有内容可显示时，那一屏有引导的空白",
  "aka": [
   "空白页",
   "无结果页",
   "zero state",
   "blank state"
  ],
  "def": "空状态是内容区没有条目时显示的那一屏——可能是首次使用、筛选后没有结果、或者东西都被删了。它要说明现在是什么情况（但不指责用户），并给出当下最有用的那个下一步动作。它是一个被设计过的产品状态，不是留白，也不是一条报错信息。",
  "phrases": [
   "列表里什么都没有时的那个提示",
   "搜不到结果时那屏插图和按钮",
   "刚注册还没内容时的引导页"
  ],
  "parts": [
   {
    "n": "状态插图（State illustration）",
    "c": "aria-hidden=\"true\"",
    "g": "那张小图或图标，纯装饰，要加 aria-hidden，别让读屏念文件名。"
   },
   {
    "n": "引导操作（Recovery action）",
    "c": "<button>",
    "g": "「新建」「清除筛选」这类按钮，一次只给一个主要动作，别堆五个选项。"
   }
  ],
  "prompt": "为空状态单独设计一屏：一句说明现在的处境（不指责用户），配一个最相关的下一步按钮（新建 / 清除筛选 / 导入），插图对读屏隐藏；筛选无结果和首次使用要区分文案；用 role=\"status\" 让读屏在结果变化时播报。",
  "debug": "排查我的空状态：重点看首次使用和无结果是否共用了同一句文案；筛选后是否只显示空白而没有「清除筛选」；插图是否被读屏读成图片名；空状态容器是否高度塌陷导致页脚上移；加载中与空状态是否混淆（应该先 skeleton 再空状态）。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<section>"
   },
   {
    "k": "ARIA",
    "v": "aria-labelledby"
   },
   {
    "k": "ARIA",
    "v": "role=\"status\""
   }
  ],
  "rel": [
   "web/skeleton-spinner",
   "web/toast",
   "web/command-palette"
  ],
  "kind": "panel",
  "hot": 62,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/floating-buttons",
  "platform": "web",
  "zh": "悬浮按钮",
  "en": "Floating Action Button vs. Chat Launcher vs. Back-to-Top",
  "api": "position: fixed",
  "tag": "右下角那三个圆形按钮：主操作、客服、回到顶部",
  "aka": [
   "悬浮操作按钮",
   "客服气泡",
   "回到顶部",
   "FAB"
  ],
  "def": "右下角那几个圆按钮是三种东西。FAB（悬浮操作按钮）是一个应用最主要动作的入口，通常是个「+」，点开还能扇出一圈带标签的小动作。客服启动器是打开在线客服的那个圆气泡（Intercom 叫 Messenger launcher），常带问候气泡和红色未读角标。回到顶部按钮只在页面往下滚了一段之后才出现，滚回顶部就消失。",
  "phrases": [
   "右下角那个加号圆按钮",
   "点开是客服聊天的气泡",
   "滚下去才出现的向上箭头"
  ],
  "parts": [
   {
    "n": "主操作按钮（FAB）",
    "c": "FloatingActionButton",
    "g": "一屏只应有一个，代表这个页面最主要的创建类动作，位置固定在右下角。"
   },
   {
    "n": "展开子动作（Speed dial）",
    "c": "<SpeedDial>",
    "g": "点 FAB 后展开的几个小按钮，每个都要带文字标签，否则图标猜不出来。"
   },
   {
    "n": "客服启动器（Chat launcher）",
    "c": "alignment (Intercom)",
    "g": "打开在线客服的圆气泡，需要能被键盘聚焦，并在有新消息时播报。"
   },
   {
    "n": "问候气泡（Greeting bubble）",
    "c": "",
    "g": "启动器旁边那句「需要帮忙吗」，不能盖住主内容，且可永久关闭。"
   },
   {
    "n": "回到顶部（Back-to-top）",
    "c": "FloatButton.BackTop",
    "g": "滚动超过一屏后出现，点击平滑回顶；不要与 FAB 叠在同一个位置。"
   }
  ],
  "prompt": "把右下角的悬浮按钮分清楚：FAB 只承载页面最主要的一个创建动作，展开的扇出项必须带文字标签；客服启动器独立成品，带可关闭的问候气泡；回到顶部只在滚动超过 80vh 后出现。三者不要重叠，并且都要有 aria-label。",
  "debug": "排查我的悬浮按钮：重点看是否在移动端挡住了底部标签栏或键盘；FAB 是否在每个页面都出现导致没有主次；扇出项只有图标没有标签；客服气泡是否无法关闭并且遮住了表单提交按钮；回到顶部按钮在页面很短时仍然显示。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "position: fixed"
   },
   {
    "k": "Jetpack Compose",
    "v": "FloatingActionButton"
   },
   {
    "k": "Material UI",
    "v": "<Fab>"
   },
   {
    "k": "Material UI",
    "v": "<SpeedDial>"
   },
   {
    "k": "Ant Design",
    "v": "FloatButton.BackTop"
   },
   {
    "k": "Intercom",
    "v": "custom_launcher_selector"
   }
  ],
  "rel": [
   "web/bottom-navigation",
   "web/chat-bubble",
   "web/sticky-fixed",
   "web/floating-pill-bar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/floating-pill-bar",
  "platform": "web",
  "zh": "悬浮胶囊导航栏",
  "en": "Floating Navbar vs. Floating Toolbar",
  "api": "position: fixed; border-radius: 9999px",
  "tag": "离屏幕边缘几像素、圆角胶囊状的悬浮导航或工具条",
  "aka": [
   "胶囊导航",
   "悬浮岛",
   "floating pill bar",
   "floating toolbar"
  ],
  "def": "两者都是离视口边缘留出几像素、圆角胶囊形状的悬浮条（position: fixed），常常带毛玻璃，滚动时能透出下面的页面。工具栏还能折叠成一个圆按钮再展开。它不是顶部通栏的 header，也不是只在选中内容时才出现的选择工具栏，更不是单个悬浮操作按钮。",
  "phrases": [
   "中间悬浮着的那条圆角导航",
   "滚动时会折叠成小圆点的工具栏",
   "带毛玻璃效果的胶囊菜单"
  ],
  "parts": [
   {
    "n": "悬浮导航（Floating navbar）",
    "c": "<nav> + position: fixed",
    "g": "滚到哪都跟着的胶囊导航，用 <nav> 加 position: fixed，注意别遮住页面首屏内容。"
   },
   {
    "n": "悬浮工具栏（Floating toolbar）",
    "c": "HorizontalFloatingToolbar",
    "g": "承载编辑动作的胶囊条，role=\"toolbar\"，内部按钮要支持方向键切换。"
   },
   {
    "n": "折叠开关（Collapse toggle）",
    "c": "expanded",
    "g": "把工具栏收成一个圆钮再展开的按钮，要保留 aria-expanded 状态。"
   }
  ],
  "prompt": "做悬浮胶囊导航：position: fixed 并距屏幕边缘 12–16px，border-radius: 9999px，backdrop-filter: blur(12px) 加半透明底色；内容区留出等高的安全间距避免被遮；工具栏折叠成圆钮时保存 aria-expanded，并支持键盘操作。",
  "debug": "排查我的悬浮胶囊栏：重点看焦点移到栏内按钮时是否被挡住一部分（需要 scroll-margin）；毛玻璃在不支持 backdrop-filter 的浏览器上是否变成透明不可读；折叠展开时高度跳变；滚动时栏是否抖动；内边距是否让窄屏内容挤成两行。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "position: fixed; border-radius: 9999px"
   },
   {
    "k": "CSS",
    "v": "backdrop-filter: blur(12px)"
   },
   {
    "k": "Jetpack Compose",
    "v": "HorizontalFloatingToolbar(expanded = …)"
   },
   {
    "k": "Jetpack Compose",
    "v": ".floatingToolbarVerticalNestedScroll(…)"
   },
   {
    "k": "HTML",
    "v": "<nav>"
   },
   {
    "k": "ARIA",
    "v": "role=\"toolbar\""
   }
  ],
  "rel": [
   "web/selection-toolbar",
   "web/header-navbar",
   "web/bottom-navigation",
   "web/floating-buttons",
   "web/sticky-fixed"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/focus-ring-web",
  "platform": "web",
  "zh": "焦点环",
  "en": "Focus Ring (:focus-visible)",
  "api": ":focus-visible",
  "tag": "键盘操作时那圈发光描边，告诉你下一个回车会落在哪",
  "aka": [
   "聚焦描边",
   "键盘焦点框",
   "focus indicator",
   "focus outline"
  ],
  "def": "焦点环标出「下一个键盘动作会作用在谁身上」。:focus 匹配任何获得焦点的元素，而 :focus-visible 让浏览器只在键盘导航（或需要强烈提示的控件）时显示这圈描边。任何时候都不要直接 outline: none 了事——要么给它换成同样显眼的替代方案，要么用 :focus-visible 只在鼠标点击时隐藏。",
  "phrases": [
   "按 Tab 时那个蓝色光圈",
   "键盘选中按钮时的虚线框",
   "点了输入框外面那圈发光"
  ],
  "parts": [
   {
    "n": "聚焦描边（Focus outline）",
    "c": "outline",
    "g": "那圈 2px 的线，颜色要和背景有足够对比，且与选中态区分开。"
   },
   {
    "n": "描边偏移（Outline offset）",
    "c": "outline-offset",
    "g": "描边与元素边缘之间的空隙，元素本身有边框时更要留出来，否则两圈线糊在一起。"
   }
  ],
  "prompt": "用 :focus-visible 提供焦点样式：2px 实线描边加 2px offset，颜色与背景对比度至少 3:1；不要全局 outline: none，鼠标点击时可以不显示但键盘必须显示；深色模式单独调色。",
  "debug": "排查我的焦点样式：重点看是否某处写了 outline: none 却没补替代样式；焦点环是否被父元素的 overflow: hidden 裁掉；在深色背景上对比度是否不够；焦点环与 hover 态是否可以区分；用鼠标点击时是否也弹出了那圈描边（应该用 :focus-visible）。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": ":focus-visible"
   },
   {
    "k": "CSS",
    "v": ":focus"
   },
   {
    "k": "HTML",
    "v": "tabindex"
   }
  ],
  "rel": [
   "web/form-field",
   "macos/focus-ring",
   "web/command-palette",
   "web/switch-checkbox-radio",
   "web/toggle-group",
   "web/sign-in-form",
   "web/otp-input"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/form-field",
  "platform": "web",
  "zh": "表单项（字段）",
  "en": "Form Field",
  "api": "<label for>",
  "tag": "标签、占位符、帮助文字、红色报错行，每个都有名字",
  "aka": [
   "输入框",
   "表单行",
   "input field",
   "text field"
  ],
  "def": "一个输入框周围其实有好几个部件：框上面那行字是标签（label），星号是必填标记，框内的灰字是占位符，框下面那行小字是帮助文字，出错时被红色报错替换。真正让读屏用户能用的是这些关联——label 的 for 指向 input 的 id，帮助与报错用 aria-describedby 挂上去，出错时加 aria-invalid。",
  "phrases": [
   "输入框上面那行说明文字",
   "框里面的灰色提示字",
   "输入错了下面那行红字"
  ],
  "parts": [
   {
    "n": "标签（Label）",
    "c": "<label for=\"…\">",
    "g": "框上方的文字，用 <label for> 绑定到 input，点击标签也能聚焦输入框。"
   },
   {
    "n": "必填标记（Required indicator）",
    "c": "required",
    "g": "星号只是视觉提示，真正的约束是 required 属性，读屏念的是后者。"
   },
   {
    "n": "占位符（Placeholder）",
    "c": "::placeholder",
    "g": "框内的示例文字，不能代替标签，输入后就会消失。"
   },
   {
    "n": "帮助文字（Helper text）",
    "c": "aria-describedby",
    "g": "框下方的补充说明，用 aria-describedby 关联到输入框。"
   },
   {
    "n": "报错信息（Error message）",
    "c": "aria-invalid=\"true\"",
    "g": "出错时替换帮助文字的那行红字，同时给输入框加 aria-invalid=\"true\"。"
   }
  ],
  "prompt": "搭一个表单字段：<label for> 绑定输入框，必填用 required 属性同时给星号，帮助文字与错误信息通过 aria-describedby 关联；出错时加 aria-invalid 并把焦点移到第一个出错的字段；占位符只放示例，不要当代替标签用。",
  "debug": "排查我的表单字段：重点看点击标签是否没有聚焦输入框；报错信息是否只在视觉上出现而没被 aria-describedby 关联；占位符对比度是否低于 4.5:1；整页校验是否只在提交时把错误堆在顶部而不定位到字段；红色是否被用来表示非错误状态。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<label for>"
   },
   {
    "k": "CSS",
    "v": "::placeholder"
   },
   {
    "k": "ARIA",
    "v": "aria-describedby"
   },
   {
    "k": "ARIA",
    "v": "aria-invalid"
   },
   {
    "k": "CSS",
    "v": ":user-invalid"
   },
   {
    "k": "HTML",
    "v": "required"
   }
  ],
  "rel": [
   "web/focus-ring-web",
   "web/combobox",
   "web/switch-checkbox-radio",
   "web/resize-handle",
   "web/sign-in-form",
   "web/date-picker",
   "web/time-pickers",
   "web/otp-input"
  ],
  "kind": "panel",
  "hot": 76,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/hamburger-menu",
  "platform": "web",
  "zh": "汉堡菜单",
  "en": "Hamburger Menu (Nav Drawer)",
  "api": "aria-expanded + aria-controls",
  "tag": "三条横线按钮，点开从侧边滑出整块导航",
  "aka": [
   "三条线菜单",
   "侧滑菜单",
   "hamburger",
   "nav drawer"
  ],
  "def": "按钮本身只是触发器：三条横线，手机上一般在左上角；它打开的是抽屉——一块从侧边滑出、盖在页面上方、底下垫着遮罩的 <nav>。它和「三个点」是亲戚但不同：三个点是更多操作，汉堡是导航入口。注意按钮和抽屉是两个元素，需要用 aria-controls 把按钮指向它控制的那块抽屉。",
  "phrases": [
   "手机左上角那三条横线",
   "点开从左边滑出来的菜单",
   "三条杠打开的全站导航"
  ],
  "parts": [
   {
    "n": "汉堡按钮（Hamburger button）",
    "c": "aria-expanded",
    "g": "触发按钮，带 aria-expanded 表示抽屉开合，aria-controls 指向抽屉的 id。"
   },
   {
    "n": "导航抽屉（Navigation drawer）",
    "c": "Sheet side=\"left\"",
    "g": "从侧边滑出的 <nav>，打开时把焦点移进去，关闭后焦点回到按钮。"
   }
  ],
  "prompt": "做汉堡菜单：按钮用 aria-expanded 和 aria-controls 关联到侧边抽屉（<nav>）；抽屉打开时加遮罩并锁定背景滚动，焦点限制在抽屉内，Esc 关闭后焦点回到按钮；桌面端宽屏时应展开成常驻导航，而不是继续藏在汉堡里。",
  "debug": "排查我的汉堡菜单：重点看抽屉打开后焦点是否还在背后页面上；背景是否还能滚动；按钮的 aria-expanded 是否随状态更新；抽屉关闭动画结束后是否还留在无障碍树里；桌面宽屏是否还在用汉堡隐藏导航。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "aria-expanded + aria-controls"
   },
   {
    "k": "HTML",
    "v": "<nav>"
   },
   {
    "k": "shadcn/ui",
    "v": "Sheet side=\"left\""
   },
   {
    "k": "Material",
    "v": "NavigationDrawer"
   }
  ],
  "rel": [
   "web/three-dots",
   "web/dialog-drawer-sheet",
   "web/scrim",
   "web/header-navbar",
   "web/bottom-navigation",
   "web/waffle-menu",
   "web/cascading-menus"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/header-navbar",
  "platform": "web",
  "zh": "站点页头 / 导航栏",
  "en": "Site Header vs. Navigation Bar",
  "api": "<header>",
  "tag": "整条顶部横带是页头，里面那排页面链接才是导航",
  "aka": [
   "顶栏",
   "顶部导航",
   "navbar",
   "topbar",
   "app bar"
  ],
  "def": "页头是横跨顶部的那一整条：logo、链接、搜索、登录都在里面，HTML 里是页面级的 <header>（banner 地标）。导航栏只是它内部那组目的地链接，是一个 <nav> 元素，并用 aria-current=\"page\" 标出当前所在页面。所以「页头」和「导航」不是同义词，一个包含另一个。",
  "phrases": [
   "网站最上面那条横栏",
   "有 logo 和登录按钮的顶栏",
   "点链接跳页面那排按钮"
  ],
  "parts": [
   {
    "n": "站点页头（Site header）",
    "c": "<header>",
    "g": "顶部整条区域，用 <header>，内部通常还包含搜索、账户入口和次级操作。"
   },
   {
    "n": "导航区域（Navigation region）",
    "c": "<nav>",
    "g": "页头里那组页面链接，用 <nav> 包裹，并给它一个可读的 aria-label。"
   },
   {
    "n": "当前页链接（Current-page link）",
    "c": "aria-current=\"page\"",
    "g": "代表你现在所在页面的那个链接，加 aria-current=\"page\" 并做视觉标记。"
   }
  ],
  "prompt": "搭页面顶部：用 <header> 包住整条横带（logo、搜索、账户），里面单独用一个 <nav> 装页面链接，当前页链接加 aria-current=\"page\"；吸顶时给它一个滚动后的边框或阴影，移动端降到汉堡菜单。",
  "debug": "排查我的页头：重点看吸顶时高度是否变化导致下方内容跳动；导航链接是否在窄屏被挤成两行；aria-current 是否只在首页存在；页头是否被 z-index 更高的内容盖住；深色模式下 logo 是否还是深色的看不见。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<header>"
   },
   {
    "k": "HTML",
    "v": "<nav>"
   },
   {
    "k": "ARIA",
    "v": "aria-current=\"page\""
   },
   {
    "k": "ARIA",
    "v": "role=\"banner\""
   }
  ],
  "rel": [
   "web/hamburger-menu",
   "web/sticky-fixed",
   "web/breadcrumbs",
   "macos/menu-bar",
   "web/alert-callout-banner",
   "web/bottom-navigation",
   "web/scroll-effects",
   "web/waffle-menu",
   "web/account-menu",
   "web/floating-pill-bar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/hover-card",
  "platform": "web",
  "zh": "悬停卡片",
  "en": "Hover Card",
  "api": "HoverCard",
  "tag": "鼠标停在人名或链接上，浮出一张更详细的预览卡",
  "aka": [
   "悬停预览",
   "资料预览",
   "hover preview",
   "profile preview"
  ],
  "def": "悬停卡片是挂在人、地点或链接上的富预览：比 tooltip 信息多，可以有头像、简介、少量操作按钮，同时不打断页面使用。它必须能在键盘聚焦时同样打开，并且从触发器移到卡片的路上不能闪断——这需要给打开和关闭都留一点延迟，以及在两者之间留一块「安全区」。",
  "phrases": [
   "鼠标放到头像上弹出来的资料卡",
   "提到某人时悬停出现的简介",
   "放在链接上会预览内容的那个浮层"
  ],
  "parts": [
   {
    "n": "预览触发器（HoverCardTrigger）",
    "c": "HoverCardTrigger",
    "g": "被悬停或聚焦的那个名字、头像或链接，必须能通过 Tab 聚焦。"
   },
   {
    "n": "预览内容（HoverCardContent）",
    "c": "HoverCardContent",
    "g": "浮出的卡片本体，与触发器保持几像素的间距而不留空隙，指针才能移进去。"
   }
  ],
  "prompt": "实现悬停卡片：hover 和 focus 都能打开，打开延迟约 300ms、关闭延迟约 200ms，卡片与触发器之间留一条不可见的连接区避免鼠标移进去时闪断；卡片内如果有按钮，必须能通过键盘进入；触屏设备上改为点击打开。",
  "debug": "排查我的悬停卡片：重点看鼠标从触发词移向卡片时是否中途关闭；键盘 Tab 到触发词时是否不打开；卡片是否被父容器的 overflow: hidden 裁掉；在触屏设备上完全无法触发；卡片超出视口右边缘被切一半。现象是：",
  "code": [
   {
    "k": "Radix",
    "v": "HoverCard"
   },
   {
    "k": "CSS",
    "v": ":hover"
   },
   {
    "k": "HTML",
    "v": "popover"
   },
   {
    "k": "CSS",
    "v": ":focus-visible"
   }
  ],
  "rel": [
   "web/popover-dropdown-tooltip",
   "web/combobox",
   "web/focus-ring-web",
   "macos/popover",
   "web/card",
   "web/avatar-group",
   "web/hover-effects",
   "web/account-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 }
]
);
