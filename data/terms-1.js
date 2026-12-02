/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "web/accordion",
  "platform": "web",
  "zh": "折叠面板",
  "en": "Accordion (Disclosure)",
  "api": "<details>",
  "tag": "一列标题，点开就地展开内容，下面的模块跟着往下让",
  "aka": [
   "展开收起面板",
   "折叠菜单",
   "disclosure",
   "expander",
   "手风琴",
   "Collapse"
  ],
  "def": "手风琴是一列纵向堆叠的标题，每个标题负责展开或收起自己那片内容；展开时列表就地变长，下方的区块整体下移。允许同时开一个还是一直开多个，取决于你选的是「手风琴」还是「独立折叠板」两种模式。原生 details + summary 就自带这套展开语义和键盘行为，不需要自己写状态。",
  "phrases": [
   "点一下标题下面就长出来的那块",
   "能展开收起的问答列表",
   "每次只能开一个的那种折叠列表"
  ],
  "parts": [
   {
    "n": "展开触发器（Disclosure trigger）",
    "c": "<summary>",
    "g": "整行可点的标题，点它切换展开状态；键盘上 Enter 和空格同样有效。"
   },
   {
    "n": "展开指示器（Disclosure indicator）",
    "c": "<summary>::marker",
    "g": "标题旁边那个小三角或加号，只表示「这里能开」，方向随状态旋转。"
   },
   {
    "n": "展开面板（Disclosure panel）",
    "c": "<details>",
    "g": "被展开的内容区，收起时应该从无障碍树里一并隐藏，而不只是视觉上高度为 0。"
   }
  ],
  "prompt": "用 <details>/<summary> 实现手风琴：点击标题就地展开或收起内容面板，展开时下方内容顺次下移；需要「同时只开一个」时给 details 加上相同的 name 属性；指示三角随展开状态旋转，展开面板保留在 DOM 中以便搜索引擎抓取。",
  "debug": "排查我的手风琴（details/summary 或 Radix Accordion）：重点看收起的面板是否只是 height:0 但仍能被 Tab 和读屏访问；动画是否因为 height:auto 无法过渡而突然跳变；同一组内是否漏了 name/type=\"single\" 导致多个同时展开；点击标题时是否被内部链接抢走事件。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<details>"
   },
   {
    "k": "HTML",
    "v": "<summary>"
   },
   {
    "k": "HTML",
    "v": "name"
   },
   {
    "k": "Radix",
    "v": "Accordion"
   }
  ],
  "rel": [
   "web/tabs",
   "macos/disclosure-triangle",
   "macos/sidebar"
  ],
  "kind": "panel",
  "hot": 88,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/account-menu",
  "platform": "web",
  "zh": "账号菜单",
  "en": "Account Menu (User Menu)",
  "api": "<button aria-haspopup=\"menu\" aria-expanded>",
  "tag": "右上角那个圆头像，点开是跟账号有关的菜单",
  "aka": [
   "头像下拉菜单",
   "个人中心菜单",
   "avatar dropdown",
   "profile menu"
  ],
  "def": "账号菜单挂在右上角的头像或名字上，点开后是一块与当前账号相关的面板：最上面是「你是谁」（姓名、邮箱），中间是个人资料、偏好设置，最后是退出登录。它应该用点击打开而不是悬停，因为悬停展开的菜单在触屏上根本到不了。它既不是头像组（一排叠起来的人脸），也不是悬停卡（只预览不可点），更不是九宫格启动器。",
  "phrases": [
   "右上角点头像弹出来的那个菜单",
   "有退出登录的那个小浮层",
   "显示我邮箱的那个下拉框"
  ],
  "parts": [
   {
    "n": "头像按钮（Avatar button）",
    "c": "<button aria-haspopup=\"menu\">",
    "g": "可聚焦的触发控件，带 aria-haspopup=\"menu\" 和 aria-expanded，明确告诉读屏「我下面有菜单」。"
   },
   {
    "n": "菜单面板（Menu panel）",
    "c": "role=\"menu\"",
    "g": "role=\"menu\" 的浮层，通常与头像右边缘对齐（align=\"end\"），避免贴到屏幕外。"
   },
   {
    "n": "账号信息区（Identity block）",
    "c": "<DropdownMenuLabel>",
    "g": "面板顶部那行姓名加邮箱，回答「我现在登录的是谁」。"
   }
  ],
  "prompt": "做一个账号菜单：右上角头像按钮（aria-haspopup=\"menu\"、aria-expanded）点击打开 role=\"menu\" 面板，右边缘与头像对齐；面板顶部放姓名与邮箱，下面放个人资料、偏好设置，最后是退出登录；点击外部或按 Esc 关闭并把焦点还给头像，不要用 hover 触发。",
  "debug": "排查我的账号菜单（Radix DropdownMenu / shadcn DropdownMenu）：重点看 aria-expanded 是否真的随状态更新；打开后焦点是否进入菜单而不是留在页面；Esc 关闭后焦点是否回到头像；面板是否因为父元素 overflow:hidden 被裁掉；在移动端是否只能悬停打开。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "<button aria-haspopup=\"menu\" aria-expanded>"
   },
   {
    "k": "ARIA",
    "v": "role=\"menu\""
   },
   {
    "k": "Radix",
    "v": "<DropdownMenu.Content align=\"end\">"
   },
   {
    "k": "shadcn/ui",
    "v": "<DropdownMenuLabel>"
   },
   {
    "k": "Material UI",
    "v": "<Menu> + <Avatar>"
   },
   {
    "k": "Clerk",
    "v": "<UserButton />"
   }
  ],
  "rel": [
   "web/avatar-group",
   "web/popover-dropdown-tooltip",
   "web/hover-card",
   "web/header-navbar",
   "web/waffle-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/alert-callout-banner",
  "platform": "web",
  "zh": "行内提示 / 提示块 / 通告栏",
  "en": "Inline Alert vs. Callout vs. Banner",
  "api": "<Alert severity=\"warning\">",
  "tag": "和页面一起写死、挨着内容出现的提示框，不是 Toast",
  "aka": [
   "警告框",
   "提示条",
   "callout",
   "admonition",
   "announcement banner"
  ],
  "def": "长得像同一类盒子，区别在位置和去留：跟内容写在一起、挨着它要提醒的那段文字、通常关不掉的，是 callout（文档里叫 admonition，GitHub 写成 > [!WARNING]）；横在页面或整站最顶上、通栏的那条，是 banner（也叫 site alert）。两个都不是 Toast——Toast 浮在布局之上、自己会消失；也不是 macOS 那种居中弹出的 Alert。",
  "phrases": [
   "文档里那种带左边竖条的提示框",
   "页面最顶上那条通栏公告",
   "内容旁边那个黄色警告块"
  ],
  "parts": [
   {
    "n": "强调边条（Accent border）",
    "c": "border-inline-start",
    "g": "左侧那条 3–4px 的竖线，用颜色快速标出严重程度（border-inline-start）。"
   },
   {
    "n": "状态底色（Severity surface）",
    "c": "variant=\"standard\"",
    "g": "整块的浅色背景，和边条同色系，负责在视觉上把这块从正文里拉出来。"
   },
   {
    "n": "状态图标（Severity indicator）",
    "c": "severity=\"warning\"",
    "g": "信息、警告、错误各一个图标，让色盲用户也能分辨等级。"
   },
   {
    "n": "关闭控件（Dismiss control）",
    "c": "onClose",
    "g": "可选的 ✕，只给可关的提示用；页面级公告通常不给关。"
   },
   {
    "n": "提示内的操作（Alert action）",
    "c": "action",
    "g": "提示自带的一两个按钮，比如「立即升级」「查看详情」。"
   }
  ],
  "prompt": "用行内提示块（inline alert / callout）而不是 Toast：它需要固定写在页面里、紧贴它要提醒的那段内容，带左侧强调边条、严重度图标和可选的行动按钮；只有整站级别的通知才用通栏 banner；不要用 position: fixed 浮层，也不要自动消失。",
  "debug": "排查我的行内提示（MUI Alert / Ant Alert）：重点看用了 role=\"alert\" 的静态提示是否在页面加载时就把读屏惊醒（静态内容应该用 role=\"note\" 或不加角色）；可关闭的提示关闭后是否还占位；severity 的颜色对比度是否低于 4.5:1；banner 是否遮住了 sticky 头部。现象是：",
  "code": [
   {
    "k": "Material UI",
    "v": "<Alert severity=\"warning\">"
   },
   {
    "k": "Ant Design",
    "v": "<Alert type=\"warning\" />"
   },
   {
    "k": "ARIA",
    "v": "role=\"alert\""
   },
   {
    "k": "ARIA",
    "v": "role=\"status\""
   },
   {
    "k": "Markdown",
    "v": "> [!WARNING]"
   },
   {
    "k": "USWDS",
    "v": ".usa-site-alert"
   },
   {
    "k": "CSS",
    "v": "border-inline-start"
   }
  ],
  "rel": [
   "web/toast",
   "web/dialog-drawer-sheet",
   "web/badge-chip-pill",
   "web/header-navbar",
   "macos/alert"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/avatar-group",
  "platform": "web",
  "zh": "头像组",
  "en": "Avatar Group",
  "api": "AvatarGroup",
  "tag": "几个头像叠着排，末尾用 +N 收尾",
  "aka": [
   "人脸堆",
   "重叠头像",
   "facepile",
   "avatar stack"
  ],
  "def": "头像组把多个人的头像重叠排成一行，用来表示「这些人都在这个项目里」。每个人的圆之间留一圈与背景同色的窄缝，看起来才有前后层次；位置不够时最后一个圆会变成计数（+7）而不是继续挤。没有头像的人退回用姓名首字母的色块，而不是空白或默许的灰色人形。",
  "phrases": [
   "一排叠在一起的小头像",
   "最后那个写着加几的圆圈",
   "协作者那一堆人脸"
  ],
  "parts": [
   {
    "n": "重叠排列（Avatar stack）",
    "c": "margin-inline-start: -10px",
    "g": "后一个头像压在前一个上，用负 margin 控制重叠量（margin-inline-start: -10px）。"
   },
   {
    "n": "分隔描边（Separation ring）",
    "c": "border",
    "g": "每个头像外面那圈描边，颜色取自背景，作用是让重叠的头像不糊成一片。"
   },
   {
    "n": "首字母占位（Fallback initials）",
    "c": "AvatarFallback",
    "g": "没上传照片时显示的姓名首字母，背景色按姓名哈希固定，保证同一个人每次颜色一致。"
   },
   {
    "n": "溢出计数（Overflow avatar）",
    "c": "AvatarGroupCount",
    "g": "末尾那个 +N，N 是没显示出来的人数，悬停或点击后展开完整列表。"
   }
  ],
  "prompt": "做一个头像组（AvatarGroup）：头像横向重叠排列，每个圆外侧留一圈背景色描边做分隔；超出显示上限时，最后一个位置换成 +N 溢出计数，点击后展示完整成员列表；没有头像的用户用姓名首字母加固定哈希底色回退。",
  "debug": "排查我的头像组：重点看负 margin 重叠后描边是否把相邻头像切掉；+N 计数是否算错（含不含自己）；头像图片加载失败时是否留出空白而不是回退首字母；在 RTL 布局下重叠方向是否反了；读屏时是否把每个头像都念一遍造成噪音。现象是：",
  "code": [
   {
    "k": "Material UI",
    "v": "AvatarGroup"
   },
   {
    "k": "shadcn/ui",
    "v": "AvatarGroupCount"
   },
   {
    "k": "CSS",
    "v": "margin-inline-start"
   },
   {
    "k": "Chakra UI",
    "v": "stacking"
   },
   {
    "k": "Ant Design",
    "v": "Avatar.Group"
   },
   {
    "k": "Fluent UI React v8",
    "v": "Facepile"
   }
  ],
  "rel": [
   "web/badge-chip-pill",
   "web/hover-card",
   "web/status-dot",
   "web/chat-bubble",
   "web/account-menu"
  ],
  "kind": "panel",
  "hot": 80,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/badge-chip-pill",
  "platform": "web",
  "zh": "徽标 / 标签（Chip）/ 胶囊 / 标记",
  "en": "Badge vs. Chip vs. Pill vs. Tag",
  "api": "Badge",
  "tag": "都是小而扁的标记，靠用途而不是圆角区分",
  "aka": [
   "角标",
   "小圆点数字",
   "chip",
   "tag",
   "lozenge"
  ],
  "def": "Badge 是挂在别的对象上的极小计数或状态（未读 3、新功能）；chip 是一个可选中、可编辑、可删除的小标记；pill 只是在描述胶囊这个形状，不规定行为；tag 通常是不接受交互的类别元数据。判断该叫哪个，看它干的是什么活，别看它有多圆。",
  "phrases": [
   "图标右上角那个红点数字",
   "可以叉掉的小标签",
   "写着「新」的小方块"
  ],
  "parts": [
   {
    "n": "角标锚点（Badge anchor）",
    "c": "Badge",
    "g": "badge 依附的那个图标或头像，badge 用绝对定位贴在它的角上。"
   },
   {
    "n": "角标数值（Badge count）",
    "c": "Badge",
    "g": "数字本身，超过 99 要变成 99+，否则会把容器撑变形。"
   },
   {
    "n": "移除按钮（Chip remove）",
    "c": "<button aria-label>",
    "g": "chip 里的 ✕，必须是独立可聚焦的按钮，并有 aria-label 说明删的是哪个。"
   },
   {
    "n": "选中态（Selected chip state）",
    "c": "aria-pressed",
    "g": "可选择的 chip 被选中时的底色变化，同时用 aria-pressed 告诉读屏。"
   }
  ],
  "prompt": "用徽标（badge）表示挂在图标或头像上的计数与状态，超过 99 显示 99+；用 chip 表示可选中、可删除的小标记，删除按钮要有 aria-label；pill 只描述形状不描述行为；tag 用于不可交互的分类元数据。按用途选词，不要只按圆角区分。",
  "debug": "排查我的徽标与标签：重点看 badge 数字变大时是否把布局挤歪（应该绝对定位并给 min-width）；99+ 的截断逻辑是否存在；chip 的 ✕ 是否能被键盘单独聚焦；颜色是否只靠色相区分状态；被删除的 chip 是否真的从 tab 顺序里移除。现象是：",
  "code": [
   {
    "k": "shadcn/ui",
    "v": "Badge"
   },
   {
    "k": "HTML",
    "v": "<button>"
   },
   {
    "k": "ARIA",
    "v": "aria-label"
   }
  ],
  "rel": [
   "macos/dock-badge",
   "web/toggle-group",
   "web/switch-checkbox-radio",
   "web/multi-select",
   "web/avatar-group",
   "web/alert-callout-banner",
   "web/status-dot",
   "web/bottom-navigation"
  ],
  "kind": "panel",
  "hot": 68,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/bento-grid",
  "platform": "web",
  "zh": "便当格布局",
  "en": "Bento Grid",
  "api": "display: grid + grid-column: span 2",
  "tag": "同一个网格里混着大小不同的格子，像便当盒",
  "aka": [
   "拼贴网格",
   "不等格栅格",
   "bento box layout",
   "feature grid"
  ],
  "def": "便当格是强调跨格的网格布局：至少有一块占 2×2 或 2×1，其余仍落在同一套轨道和间距上，所以整体看起来整齐但大小不一。它和普通卡片网格的区别就在这个跨格——如果每块都是 1×1，那就只是网格，不是便当格。实际实现通常用 grid-template-areas 或 col-span / row-span 显式指定谁跨几格。",
  "phrases": [
   "苹果官网那种大小不一的格子",
   "有的格子占两格的那种排版",
   "拼在一起像便当盒的首屏"
  ],
  "parts": [
   {
    "n": "跨格块（Spanning tile）",
    "c": "grid-column: span 2",
    "g": "占多列或多行的那块，是这套布局成立的关键（grid-column: span 2）。"
   },
   {
    "n": "格间距（Gap）",
    "c": "gap",
    "g": "所有格子共享的 gutter，必须一致，否则一眼就看得出是硬拼的。"
   }
  ],
  "prompt": "用 CSS Grid 做便当格布局：display: grid 配 grid-template-columns: repeat(4, 1fr)，至少一块用 grid-column: span 2 / grid-row: span 2 占据更大面积，所有格子共享同一个 gap；小屏时降级成单列或两列，不要保留跨格。",
  "debug": "排查我的便当格：重点看跨格块在网格自动流动下是否把后面的元素顶到奇怪的位置（需要显式 grid-area 或 dense）；响应式断点是否出现空洞；格子高度不一致时内容是否垂直居中；gap 是否在某个浏览器里被 margin 模拟导致对不齐。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "display: grid + grid-column: span 2"
   },
   {
    "k": "CSS",
    "v": "grid-template-columns: repeat(4, 1fr)"
   },
   {
    "k": "CSS",
    "v": "grid-template-areas"
   },
   {
    "k": "Tailwind",
    "v": "col-span-2 row-span-2"
   }
  ],
  "rel": [
   "web/masonry",
   "web/drag-and-drop",
   "web/card",
   "web/data-table",
   "web/pie-donut-chart",
   "web/waffle-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/bottom-navigation",
  "platform": "web",
  "zh": "底部导航栏（标签栏）",
  "en": "Bottom Navigation (Tab Bar)",
  "api": "UITabBar",
  "tag": "钉在手机底部的三到五个图标，切换整个页面",
  "aka": [
   "底部导航",
   "手机底栏",
   "tab bar",
   "bottom tabs"
  ],
  "def": "底部标签栏是固定在屏幕最下方的 3–5 个目的地，每个是图标加短标签，点一下整个页面上半部分换掉、栏本身不动。始终有一个标签处于选中着色状态，某个标签还可以挂角标。它不是底部抽屉（从下方滑上来盖住屏幕）、不是工具栏（执行当前页面的动作而不是切换去处），也不是网页里的 Tabs（那只切换页面里的一个区域）。",
  "phrases": [
   "手机最下面那排图标",
   "底部可以切页面的那条栏",
   "App 底下那个五个格子的导航"
  ],
  "parts": [
   {
    "n": "标签栏容器（Tab bar）",
    "c": "UITabBar",
    "g": "固定在底部的容器，iOS 上是 UITabBar，需要处理毛玻璃和分隔线。"
   },
   {
    "n": "单个标签（Tab item）",
    "c": "Tab",
    "g": "一个图标加一个短标签，标题超过 10 个字就会被截断，所以要用短词。"
   },
   {
    "n": "选中标签（Selected tab）",
    "c": "tabBarActiveTintColor",
    "g": "当前所在的分区，用强调色区分，且必须同时有非颜色的提示（图标填充态）。"
   },
   {
    "n": "计数角标（Count badge）",
    "c": "tabBarBadge",
    "g": "挂在标签上的未读数，通常只显示在消息类标签上。"
   },
   {
    "n": "安全区内边距（Safe-area inset）",
    "c": "env(safe-area-inset-bottom)",
    "g": "给 iPhone 底部横条留的空间，env(safe-area-inset-bottom)，不加就会被横条压住。"
   }
  ],
  "prompt": "做移动端底部标签栏：固定在最底部，3–5 个「图标 + 短标签」的目的地，点击切换整个页面；当前标签用强调色加填充图标双重标识并设置 aria-selected；加上 env(safe-area-inset-bottom) 适应 iPhone 底部横条；不要用它承载页面内的局部切换。",
  "debug": "排查我的底部标签栏：重点看滚动时是否被 iOS 的动态工具栏顶起或遮住；safe-area-inset-bottom 是否漏加导致被 Home 指示条压住；选中的标签是否只靠颜色区分；切换标签后滚动位置是否错误地保留在上一页；标签数量超过 5 个时是否挤成一团。现象是：",
  "code": [
   {
    "k": "UIKit",
    "v": "UITabBar"
   },
   {
    "k": "SwiftUI",
    "v": "TabView"
   },
   {
    "k": "Jetpack Compose",
    "v": "NavigationBar"
   },
   {
    "k": "React Navigation",
    "v": "createBottomTabNavigator()"
   },
   {
    "k": "SwiftUI",
    "v": "tabBarMinimizeBehavior(_:)"
   },
   {
    "k": "ARIA",
    "v": "aria-current=\"page\""
   },
   {
    "k": "CSS",
    "v": "env(safe-area-inset-bottom)"
   }
  ],
  "rel": [
   "web/tabs",
   "web/header-navbar",
   "web/hamburger-menu",
   "web/dialog-drawer-sheet",
   "web/badge-chip-pill",
   "web/floating-buttons",
   "web/floating-pill-bar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/breadcrumbs",
  "platform": "web",
  "zh": "面包屑导航",
  "en": "Breadcrumbs",
  "api": "<nav>",
  "tag": "从当前页面回退到上级的那串层级路径",
  "aka": [
   "路径导航",
   "层级导航",
   "breadcrumb trail",
   "path navigation"
  ],
  "def": "面包屑显示当前页面在层级里的位置，并给出回到各级上级页面的直接链接。最后一项是当前位置而不是链接，分隔符只是装饰、应该对读屏隐藏。层级很深时可以把中间层折成省略号，但根节点和当前页必须留着，否则用户会失去方向。",
  "phrases": [
   "页面左上角那串斜杠分隔的路径",
   "返回上级的那行小字链接",
   "首页大於分类大於当前页"
  ],
  "parts": [
   {
    "n": "分隔符（Breadcrumb separator）",
    "c": "aria-hidden=\"true\"",
    "g": "斜杠或箭头，纯装饰，要加 aria-hidden=\"true\"，否则读屏会把它念出来。"
   },
   {
    "n": "当前页项（Current-page crumb）",
    "c": "aria-current=\"page\"",
    "g": "最后一项，不可点，用 aria-current=\"page\" 标明「你在这里」。"
   },
   {
    "n": "折叠的中间层级（Collapsed ancestors）",
    "c": "BreadcrumbEllipsis",
    "g": "层数太多时折叠成 … 的那一段，点击或悬停后展开被省略的层级。"
   }
  ],
  "prompt": "做一个面包屑：用 <nav aria-label=\"Breadcrumb\"> 包裹，中间用装饰性分隔符（aria-hidden=\"true\"），最后一项是不可点的当前页并带 aria-current=\"page\"；层级过深时折成省略号但要保留根节点和当前页。",
  "debug": "排查我的面包屑：重点看分隔符是否被读屏念成「斜杠斜杠」；最后一项是否被误做成链接；页面层级变化时面包屑是否还停留在旧路径；窄屏下是否把整行挤成横向滚动而不换行；aria-label 是否和页面上其他 nav 重名。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<nav>"
   },
   {
    "k": "ARIA",
    "v": "aria-label=\"Breadcrumb\""
   },
   {
    "k": "ARIA",
    "v": "aria-current=\"page\""
   },
   {
    "k": "shadcn/ui",
    "v": "Breadcrumb"
   }
  ],
  "rel": [
   "macos/sidebar",
   "web/tabs",
   "macos/toolbar",
   "web/header-navbar",
   "web/steps",
   "web/scrollspy",
   "macos/path-bar"
  ],
  "kind": "panel",
  "hot": 70,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/card",
  "platform": "web",
  "zh": "卡片",
  "en": "Card",
  "api": "<Card>",
  "tag": "媒体、标题、正文、页脚拼成的矩形内容块",
  "aka": [
   "内容卡片",
   "信息块",
   "tile",
   "content card"
  ],
  "def": "卡片是把一块内容（图、标题、摘要、操作）收进一个矩形边界里的容器，让它在网格里跟别的卡片对齐。它由媒体区、标题区、正文区和页脚组成，每个部分都有名字。常见的「卡片下巴特别大」不是设计，是当网格把卡片拉成等高时，页脚没有吸底、缝隙全堆在了正文下面——给页脚 margin-top: auto 就好。",
  "phrases": [
   "一个框里有图有标题有按钮的那种",
   "列表里一格一格的内容块",
   "带缩略图的方形条目"
  ],
  "parts": [
   {
    "n": "媒体区（Card media）",
    "c": "usa-card__media",
    "g": "顶部的图片或视频区，需要固定的宽高比，否则每张卡片高度都不一样。"
   },
   {
    "n": "标题区（Card header）",
    "c": "CardHeader / CardTitle",
    "g": "标题加副标题，回答「这张卡讲什么」。"
   },
   {
    "n": "正文区（Card body）",
    "c": "CardContent",
    "g": "摘要文字，通常限制两到三行并截断，保证卡片高度可控。"
   },
   {
    "n": "元信息行（Metadata row）",
    "c": "<time> + CardDescription",
    "g": "时间、作者、状态这类小字，放在正文下方。"
   },
   {
    "n": "页脚区（Card footer）",
    "c": "CardFooter",
    "g": "操作按钮区，在等高网格里要用 margin-top: auto 吸到底部。"
   }
  ],
  "prompt": "做一个卡片组件：媒体区固定宽高比，标题区、正文区、页脚依次排列；正文限制行数并截断；在等高网格里给页脚加 margin-top: auto，避免出现「大下巴」；整张卡可点击时用一个覆盖整卡的链接，而不是把标题和图片都做成链接。",
  "debug": "排查我的卡片：重点看等高网格里页脚是否没有吸底导致中间空隙；图片区宽高比不固定导致网格错位；整卡点击区是否挡住了内部按钮的点击；长标题是否撑高整行；悬停抬起的阴影是否被父元素 overflow 裁掉。现象是：",
  "code": [
   {
    "k": "shadcn/ui",
    "v": "<Card>"
   },
   {
    "k": "HTML",
    "v": "<article>"
   },
   {
    "k": "CSS",
    "v": "margin-top: auto"
   },
   {
    "k": "Bootstrap",
    "v": ".card"
   }
  ],
  "rel": [
   "web/bento-grid",
   "web/masonry",
   "web/hover-card",
   "web/skeleton-spinner",
   "web/timeline",
   "web/hover-effects",
   "web/choice-cards"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/carousel",
  "platform": "web",
  "zh": "轮播",
  "en": "Carousel",
  "api": "aria-roledescription=\"carousel\"",
  "tag": "一次显示一张、用箭头或圆点翻页的横向滑动区",
  "aka": [
   "幻灯片",
   "图片轮播",
   "slider",
   "slideshow",
   "swiper"
  ],
  "def": "轮播在原地叠放多张幻灯片，一次露出其中一张，靠左右箭头或底部小圆点翻页。如果它自己不停循环滚动、不等人操作，那是跑马灯；如果点缩略图会在变暗的页面上放大看图，那是灯箱。轮播留在原位、只换幻灯片，这是它和这两个近亲的分界。",
  "phrases": [
   "可以左右翻的那组大图",
   "底下有几个小圆点的图片区",
   "首屏能滑动的横幅"
  ],
  "parts": [
   {
    "n": "幻灯片（Slide）",
    "c": "aria-roledescription=\"slide\"",
    "g": "单页内容，容器里只有一个能被 Tab 聚焦，其余要设为 inert 或 aria-hidden。"
   },
   {
    "n": "上一张 / 下一张（Prev / Next）",
    "c": "button aria-label=\"Next slide\"",
    "g": "左右箭头，必须有 aria-label，且到边界时禁用而不是静默失效。"
   },
   {
    "n": "指示点（Slide picker）",
    "c": "role=\"tablist\"",
    "g": "底部那排小圆点，点击直接跳到对应页；它的语义更接近 tablist。"
   }
  ],
  "prompt": "实现一个轮播：用 CSS scroll-snap-type: x mandatory 做原生横滑，配上一组可聚焦的上一张/下一张按钮（aria-label）和底部圆点；当前没有显示的幻灯片要设成 inert，避免键盘 Tab 进隐藏内容；默认不要自动播放，必须自动播放时要在悬停和聚焦时暂停。",
  "debug": "排查我的轮播（embla / swiper / scroll-snap）：重点看隐藏幻灯片是否还能被 Tab 聚焦；自动播放是否没有在 hover 或聚焦时暂停；切换时容器高度是否跳动（幻灯片高度不一致）；圆点是否和实际页数不同步；在移动端手势和页面纵向滚动是否互相抢。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "aria-roledescription=\"carousel\""
   },
   {
    "k": "CSS",
    "v": "scroll-snap-type: x mandatory"
   },
   {
    "k": "React",
    "v": "embla-carousel-react"
   },
   {
    "k": "JS",
    "v": "swiper"
   }
  ],
  "rel": [
   "web/marquee",
   "web/lightbox",
   "web/tabs",
   "web/pagination",
   "web/comparison-slider"
  ],
  "kind": "panel",
  "hot": 86,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/cascading-menus",
  "platform": "web",
  "zh": "子菜单 / 级联选择 / 逐级下钻",
  "en": "Submenu vs. Cascader vs. Drill-Down Menu",
  "api": "aria-haspopup=\"menu\"",
  "tag": "菜单往下开一层：旁边弹出、按列展开、或原地替换",
  "aka": [
   "二级菜单",
   "悬浮子菜单",
   "cascader",
   "flyout menu",
   "drill-down"
  ],
  "def": "三种「下一级」的打开方式。Submenu：鼠标移到带箭头的行上，下一级菜单在它右侧弹出，菜单本身不动。Cascader：同样的逻辑搬进表单里，每选一级就多一列，收起后字段里显示完整路径（如「亚洲 / 中国 / 上海」）。Drill-down：不弹出新面板，而是把当前列表原地替换成下一级，顶部多一行返回，手机上的设置页就是这么做的。访达里那排窗口宽的列是 Column View，不是这三种。",
  "phrases": [
   "鼠标放上去右边又弹出一层的菜单",
   "选省市区那种一列一列的",
   "点进去之后整页换成下一级的菜单"
  ],
  "parts": [
   {
    "n": "子菜单指示箭头（Submenu indicator）",
    "c": "aria-haspopup=\"menu\"",
    "g": "行尾那个「›」，告诉用户这里还有一层；同时要有 aria-haspopup=\"menu\"。"
   },
   {
    "n": "子菜单面板（Submenu panel）",
    "c": "DropdownMenu.SubContent",
    "g": "在父菜单右侧弹出的第二层，必须能通过键盘右方向键进入。"
   },
   {
    "n": "字段内路径回显（Path in the field）",
    "c": "displayRender",
    "g": "cascader 收起后显示的完整选择路径，而不是只显示最后一级。"
   },
   {
    "n": "级联列（Cascade column）",
    "c": "options[].children",
    "g": "每选一级追加的一列，列之间保持对齐和统一的行高。"
   },
   {
    "n": "返回行（Back row）",
    "c": ".js-drilldown-back",
    "g": "drill-down 菜单顶部的「‹ 返回」，点击回到上一级列表。"
   }
  ],
  "prompt": "选择级联形式：桌面端下拉用 submenu（悬停或方向键在图示行右侧展开第二层），表单里选层级用 cascader（每选一级追加一列，收起后显示完整路径），移动端用 drill-down（整列表替换并在顶部提供返回行）；三者都要能用方向键和 Esc 操作，不要把子菜单做成无法用键盘到达的悬停浮层。",
  "debug": "排查我的子菜单 / 级联选择：重点看子菜单是否只能用鼠标悬停进入（键盘右方向键无效）；鼠标从父项斜着移向子面板时是否中途关闭；cascader 收起后是否只显示了最后一级；drill-down 返回后滚动位置是否丢失；多层嵌套时浮层是否被视口右边缘裁掉。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "aria-haspopup=\"menu\""
   },
   {
    "k": "Radix",
    "v": "DropdownMenu.Sub"
   },
   {
    "k": "shadcn/ui",
    "v": "<DropdownMenuSub>"
   },
   {
    "k": "Ant Design",
    "v": "<Cascader options={…} />"
   },
   {
    "k": "Foundation",
    "v": "data-drilldown"
   }
  ],
  "rel": [
   "macos/context-menu",
   "web/popover-dropdown-tooltip",
   "macos/column-view",
   "web/hamburger-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/chat-bubble",
  "platform": "web",
  "zh": "聊天气泡",
  "en": "Chat Bubble (Message Bubble)",
  "api": "chat-bubble",
  "tag": "一句话一个圆角框，对方在左我在右",
  "aka": [
   "消息气泡",
   "对话框气泡",
   "message bubble",
   "speech bubble"
  ],
  "def": "聊天气泡是一段消息的圆角容器：对方的说在左边、中性色，自己的说在右边、强调色，靠位置和颜色区分说话人，而不是靠头像。靠近说话人那个角更尖的是气泡尾巴，下面那行小字放时间和已读状态，三个跳动的点是「对方正在输入」。气泡本身不做交互，消息里的链接和附件才是可点的部分。",
  "phrases": [
   "微信里那一句一句的框",
   "右边蓝色是我说的那种",
   "三个点在跳代表对方在打字"
  ],
  "parts": [
   {
    "n": "消息气泡（Message bubble）",
    "c": "chat-bubble",
    "g": "一条消息的容器，左右对齐决定归属，最大宽度通常限制在 70–80%。"
   },
   {
    "n": "气泡尾巴（Bubble tail）",
    "c": "",
    "g": "靠近说话人的那个角收窄，视觉上指向说话方；现代设计常直接省略。"
   },
   {
    "n": "消息状态（Message status）",
    "c": "<MessageStatus />",
    "g": "时间、发送中、已送达、已读，放在气泡下方的小字行。"
   },
   {
    "n": "正在输入提示（Typing indicator）",
    "c": "<TypingIndicator />",
    "g": "三个循环跳动的点，进入消息列表时应该被读屏念成「对方正在输入」。"
   }
  ],
  "prompt": "做聊天气泡：每条消息一个圆角容器，对方左对齐用中性色、自己右对齐用强调色，最大宽度约 75%；靠近说话人的角做小圆角形成尾巴；时间与已读状态放在气泡下方的小字行；整个消息列表用 role=\"log\" 和 aria-live=\"polite\"，让新消息被读屏播报。",
  "debug": "排查我的聊天气泡：重点看长英文或链接是否撑破气泡（需要 overflow-wrap: anywhere）；新消息是否没有 aria-live 导致读屏不播报；自己的气泡在 RTL 下是否还靠右；连续多条消息的头像和时间是否重复出现；自动滚动到底部时是否抢走了用户向上翻阅的位置。现象是：",
  "code": [
   {
    "k": "daisyUI",
    "v": "chat-bubble"
   },
   {
    "k": "ARIA",
    "v": "role=\"log\""
   },
   {
    "k": "daisyUI",
    "v": "chat-header"
   },
   {
    "k": "Stream Chat",
    "v": "<MessageStatus />"
   },
   {
    "k": "Stream Chat",
    "v": "<TypingIndicator />"
   },
   {
    "k": "Stream Chat",
    "v": "<MessageTimestamp />"
   }
  ],
  "rel": [
   "web/popover-dropdown-tooltip",
   "web/three-dots",
   "web/status-dot",
   "web/toast",
   "web/avatar-group",
   "web/floating-buttons"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/choice-cards",
  "platform": "web",
  "zh": "卡片式单选",
  "en": "Choice Cards (Radio Cards)",
  "api": "<input type=\"radio\">",
  "tag": "整张卡可点的单选组，选中一张就取消其他",
  "aka": [
   "单选卡片",
   "套餐卡",
   "radio cards",
   "selection cards",
   "选择卡片"
  ],
  "def": "卡片式单选把单选按钮放大成一整张卡：选一张，其余自动取消，被选中的那张加上强调色边框和淡底色。卡片里能放标题、价格和一行说明，所以套餐选择、结算时的配送方式都用它。可以同时选多个的版本叫复选卡片，语义要换成 checkbox；它也不是分段控件（一条紧凑的连体按钮），更不是普通卡片（那是在展示内容，不是在设值）。",
  "phrases": [
   "整个框都能点的套餐选择",
   "选一个就取消其他的大卡片",
   "结算时选配送方式的那组框"
  ],
  "parts": [
   {
    "n": "选中态卡片（Selected card）",
    "c": "data-state=\"checked\"",
    "g": "被选中的那张，用边框加淡底色双重标记（data-state=\"checked\"）。"
   },
   {
    "n": "选中标记（Selection indicator）",
    "c": "<RadioCard.ItemIndicator>",
    "g": "卡内的小圆点或勾，让色觉障碍用户也能看出选了哪个。"
   },
   {
    "n": "卡片说明（Card description）",
    "c": "<RadioCard.ItemDescription>",
    "g": "标题下面那行价格或权益说明，帮助用户在被选中之前就比较清楚。"
   }
  ],
  "prompt": "用原生 radio（name 相同的 <input type=\"radio\">）做卡片式单选，整张卡做 label 以便整块可点；选中态用边框加淡底色并保留下拉阴影；要能同时多选时换成 checkbox 语义；容器用 role=\"radiogroup\" 并支持方向键切换。",
  "debug": "排查我的卡片式单选：重点看整卡 label 是否让内部的链接和按钮也变成切换选中；用方向键是否能在组内切换（原生 radio 才免费获得）；选中态是否只靠边框颜色；卡片数量变化时高度是否参差；读屏是否念出了整张卡里的所有文字而没念出「已选中」。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<input type=\"radio\">"
   },
   {
    "k": "ARIA",
    "v": "role=\"radiogroup\" + aria-checked"
   },
   {
    "k": "Radix",
    "v": "<RadioCards.Root> + <RadioCards.Item>"
   },
   {
    "k": "Chakra UI",
    "v": "<RadioCard.Root> + <RadioCard.Item>"
   },
   {
    "k": "Mantine",
    "v": "<Radio.Card>"
   }
  ],
  "rel": [
   "web/switch-checkbox-radio",
   "web/toggle-group",
   "web/card",
   "macos/segmented-control"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/combobox",
  "platform": "web",
  "zh": "组合框（自动补全）",
  "en": "Combobox (Autocomplete / Typeahead)",
  "api": "role=\"combobox\"",
  "tag": "输入框打字筛选，下面浮出可选项的列表",
  "aka": [
   "自动补全",
   "下拉搜索框",
   "typeahead",
   "search select",
   "editable dropdown"
  ],
  "def": "组合框是一个可编辑的输入框加一个浮出的候选列表：打字把选项筛窄，上下方向键移动高亮项，回车确认。它和普通 select 的区别是「能搜」；能不能输入列表之外的自由文本，则由产品规则决定。难点全在焦点管理——焦点留在输入框里，靠 aria-activedescendant 告诉读屏当前高亮的是哪一项。",
  "phrases": [
   "打字就筛选的下拉框",
   "输入后下面浮出一堆建议",
   "可以搜的多选框"
  ],
  "parts": [
   {
    "n": "组合框输入框（Combobox input）",
    "c": "role=\"combobox\"",
    "g": "焦点始终在这个输入框里（role=\"combobox\"），包含 aria-expanded 与 aria-controls。"
   },
   {
    "n": "候选列表（Listbox popup）",
    "c": "role=\"listbox\"",
    "g": "role=\"listbox\" 的浮层，必须在视觉上贴着输入框，并且不超过视口。"
   },
   {
    "n": "当前高亮项（Active option）",
    "c": "aria-activedescendant",
    "g": "用方向键移动的那一项，通过 aria-activedescendant 指向它的 id，焦点不真的移过去。"
   },
   {
    "n": "已选项勾选（Selected checkmark）",
    "c": "aria-selected",
    "g": "已经选过的那一项右侧的勾，避免用户重复选择。"
   }
  ],
  "prompt": "实现组合框：输入框 role=\"combobox\"、aria-expanded、aria-controls 指向 role=\"listbox\" 的浮层；输入即筛选，方向键移动高亮项并用 aria-activedescendant 指向它（焦点留在输入框）；回车提交、Esc 关闭并恢复原值；允许自由输入时要明确提示「可创建新项」。",
  "debug": "排查我的组合框：重点看焦点是否被移到列表项导致输入中断；aria-activedescendant 是否指向了不存在的 id；中文输入法组字过程中是否触发了筛选和回车；点外部关闭后是否清空了已输入内容；列表被父容器 overflow 裁掉。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "role=\"combobox\""
   },
   {
    "k": "ARIA",
    "v": "role=\"listbox\""
   },
   {
    "k": "ARIA",
    "v": "aria-expanded"
   },
   {
    "k": "ARIA",
    "v": "aria-controls"
   },
   {
    "k": "ARIA",
    "v": "aria-activedescendant"
   },
   {
    "k": "HTML",
    "v": "<datalist>"
   }
  ],
  "rel": [
   "web/command-palette",
   "macos/popup-pulldown-combo",
   "web/popover-dropdown-tooltip",
   "web/date-picker",
   "web/multi-select"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/command-palette",
  "platform": "web",
  "zh": "命令面板",
  "en": "Command Palette",
  "api": "Command",
  "tag": "按 ⌘K 弹出的搜索框，直接搜功能而不是搜内容",
  "aka": [
   "快捷指令面板",
   "⌘K 面板",
   "quick actions",
   "launcher"
  ],
  "def": "命令面板是键盘优先的浮层：一个输入框加一列结果，结果里混着动作（新建、导出）、页面（设置、账单）和对象（某个项目），模糊搜索后回车执行。它可以替代一整套菜单，但要求每个动作都有名字、有图标、有快捷键提示。它比组合框野心更大——组合框是在一个字段里选值，命令面板是在执行异质的命令。",
  "phrases": [
   "按 ⌘K 弹出来的那个搜索框",
   "能搜索各种功能的面板",
   "回车就执行命令的那个浮层"
  ],
  "parts": [
   {
    "n": "命令输入框（Command input）",
    "c": "CommandInput",
    "g": "浮层顶部唯一的输入框，打开即聚焦，空状态下展示常用命令。"
   },
   {
    "n": "命令分组（Command group）",
    "c": "CommandGroup",
    "g": "按类型分组的标题，比如「导航」「操作」「最近」，让结果不至于一大片。"
   },
   {
    "n": "高亮命令（Active command）",
    "c": "CommandItem",
    "g": "当前会被回车执行的那一条，用底色高亮并随方向键移动。"
   },
   {
    "n": "快捷键提示（Command shortcut）",
    "c": "CommandShortcut",
    "g": "行尾的 ⌘N 之类，告诉用户这个动作平时不必开面板也能用。"
   }
  ],
  "prompt": "做一个命令面板：⌘K / Ctrl+K 打开一个 role=\"dialog\" 的浮层，内部是 role=\"combobox\" 的输入框加分组结果列表；方向键移动、回车执行、Esc 关闭并把焦点还回原处；每条结果展示图标、名称和快捷键；空查询时展示最近使用和常用命令。",
  "debug": "排查我的命令面板（cmdk / shadcn Command）：重点看打开后焦点是否真的进入输入框；关闭后焦点是否丢失到 body；⌘K 是否被浏览器或输入法抢走；中文搜索是否只匹配前缀；结果过多时是否没有虚拟滚动导致卡顿；Esc 是否同时关闭了底下的对话框。现象是：",
  "code": [
   {
    "k": "shadcn/ui",
    "v": "Command"
   },
   {
    "k": "ARIA",
    "v": "role=\"dialog\""
   },
   {
    "k": "ARIA",
    "v": "role=\"combobox\""
   },
   {
    "k": "Radix",
    "v": "Dialog"
   }
  ],
  "rel": [
   "web/combobox",
   "web/dialog-drawer-sheet",
   "web/focus-ring-web",
   "macos/toolbar"
  ],
  "kind": "panel",
  "hot": 78,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 }
]
);
