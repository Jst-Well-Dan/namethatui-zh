/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "web/time-pickers",
  "platform": "web",
  "zh": "时间选择器",
  "en": "Wheel Picker vs. Time Field vs. Clock Dial",
  "api": "<input type=\"time\">",
  "tag": "选时间的三种方式：滚轮、输入框、圆表盘",
  "aka": [
   "滚轮选时间",
   "时间输入框",
   "表盘选时",
   "time picker",
   "wheel picker"
  ],
  "def": "三种选时间的方式。滚轮选择器：一列可以拨动的鼓轮，选中的那一行停在中间的灰带里，iPhone 闹钟就是这个。时间字段：网页里最常见的是一个可输入或分段的框（input type=\"time\"），按时、分、上下午分三段填。表盘：一个圆形钟面，拖动指针或点数字选时间，Material 的 TimeClock 就是它。三者都要处理 12/24 小时制和本地化，不要自己写死格式。",
  "phrases": [
   "上下拨动的那个时间轮",
   "输入 14:30 的那个时间框",
   "圆形表盘上点数字选时间"
  ],
  "parts": [
   {
    "n": "选中高亮带（Selection band）",
    "c": "",
    "g": "滚轮中间那条灰带，标出当前选中的那一行，上下滚动的行要逐渐淡出。"
   },
   {
    "n": "当前分段（Focused segment）",
    "c": "<input type=\"time\">",
    "g": "时间字段里被聚焦的那一段（时 / 分 / 上下午），用方向键加减。"
   },
   {
    "n": "表盘指针（Clock hand）",
    "c": "TimePicker (Jetpack Compose) · TimeClock (Material UI)",
    "g": "圆形选择器里那根指示线，拖动它选择小时或分钟。"
   }
  ],
  "prompt": "优先用原生 <input type=\"time\"> 以获得系统选择器与本地化，只有在移动端原生体验差时才自绘；自绘时 12/24 小时跟随系统区域设置，分段时间字段支持方向键和数字直接输入；滚轮选择器提供 aria-valuetext 读出完整时间。",
  "debug": "排查我的时间选择器：重点看 12 小时制下 AM/PM 是否被丢掉导致时间差 12 小时；时区换算是否在保存时出错；滚轮在触屏上是否和页面滚动打架；输入 \"9:5\" 这类不完整值是否被静默接受；时间字段在窄屏是否被截断。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<input type=\"time\">"
   },
   {
    "k": "UIKit",
    "v": "UIDatePickerStyle.wheels"
   },
   {
    "k": "SwiftUI",
    "v": ".datePickerStyle(.wheel)"
   },
   {
    "k": "Jetpack Compose",
    "v": "TimePicker"
   },
   {
    "k": "Material UI",
    "v": "<TimeClock />"
   },
   {
    "k": "AppKit",
    "v": "NSDatePicker.Style.clockAndCalendar"
   }
  ],
  "rel": [
   "web/date-picker",
   "macos/stepper",
   "web/form-field",
   "web/otp-input",
   "web/number-animations"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/timeline",
  "platform": "web",
  "zh": "时间线",
  "en": "Timeline",
  "api": "<Timeline>",
  "tag": "一条竖线串起带时间的点，按发生顺序排下来",
  "aka": [
   "垂直时间轴",
   "活动记录",
   "activity feed",
   "event history"
  ],
  "def": "时间线用一条竖线把若干带时间的点串起来，每点旁边写一件已经发生过的事：物流轨迹、活动记录、更新日志都是它。它长得像竖向的步骤条，但语义相反——步骤条是「还要走完的流程」，时间线是「已经发生的历史」，最多加上一个正在进行中的事件。",
  "phrases": [
   "物流详情那条竖着的时间轴",
   "一条线上一个个小圆点",
   "按时间倒序的活动记录"
  ],
  "parts": [
   {
    "n": "时间点（Timeline dot）",
    "c": "<TimelineDot />",
    "g": "竖线上的圆点，进行中的事件用实心，未来的保持空心。"
   },
   {
    "n": "连接线（Timeline connector）",
    "c": "<TimelineConnector />",
    "g": "圆点之间那条线，已发生的那段通常加深。"
   },
   {
    "n": "对侧内容（Opposite content）",
    "c": "<TimelineOppositeContent>",
    "g": "放在线的另一侧的时间或元信息，窄屏时应并到同一侧。"
   },
   {
    "n": "进行中项（In-progress item）",
    "c": "loading: true",
    "g": "当前那个还没完成的事件，用加载态或强调色标出，最多一个。"
   }
  ],
  "prompt": "用有序列表实现时间线：每条是 <li>，时间用 <time datetime> 包裹，已发生事件实心点、未来事件空心点，最多一项标记为进行中；同一份内容在窄屏改为单侧对齐，不要保留左右分栏。",
  "debug": "排查我的时间线：重点看连接线是否被最后一个圆点多画出一截；长文案换行后圆点与文本是否错位；时间格式是否混用（相对时间和绝对时间）；倒序排列时线的方向是否看起来像进度；读屏是否漏掉了时间元素。现象是：",
  "code": [
   {
    "k": "Material UI",
    "v": "<Timeline>"
   },
   {
    "k": "HTML",
    "v": "<ol>"
   },
   {
    "k": "Ant Design",
    "v": "<Timeline items={items} />"
   },
   {
    "k": "Chakra UI",
    "v": "<Timeline.Root>"
   },
   {
    "k": "HTML",
    "v": "<time datetime=\"2026-09-20\">"
   },
   {
    "k": "Material UI",
    "v": "<TimelineOppositeContent>"
   }
  ],
  "rel": [
   "web/steps",
   "web/progress-indicators",
   "web/card"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/toast",
  "platform": "web",
  "zh": "轻提示",
  "en": "Toast (Snackbar)",
  "api": "role=\"status\"",
  "tag": "操作完成后在角落一闪即逝、不打断你的小提示",
  "aka": [
   "操作提示",
   "浮层提示",
   "snackbar",
   "in-app notification"
  ],
  "def": "轻提示是操作后出现在屏幕角落的一条短消息，几秒后自动消失，用来确认「已保存」「已复制」这类临时结果，不打断当前工作。它不像通知横幅那样占据版面、也不要求你确认。关键细节都在计时器上：鼠标悬停或键盘焦点进入时必须暂停倒计时，否则用户来不及点里面那个「撤销」。",
  "phrases": [
   "角落里那个一闪就没的小提示",
   "点了保存之后自己消失的提示",
   "底部弹出又淡出的那条消息"
  ],
  "parts": [
   {
    "n": "提示视口（Toast viewport）",
    "c": "Toaster",
    "g": "所有轻提示堆叠出现的固定角落容器，用 position: fixed，且不能挡住主要操作区。"
   },
   {
    "n": "状态消息（Status message）",
    "c": "role=\"status\"",
    "g": "role=\"status\" 或 aria-live=\"polite\"，让读屏在不打断当前朗读的情况下播报。"
   },
   {
    "n": "提示内动作（Toast action）",
    "c": "ToastAction",
    "g": "提示里的「撤销」之类的按钮，必须让提示在悬停或聚焦时暂停消失。"
   }
  ],
  "prompt": "用 role=\"status\" 的 live region 在操作成功后播报轻提示，固定在同一个角落、不阻塞页面；非必要消息 4–5 秒后自动关闭，并在鼠标悬停或键盘聚焦时暂停计时；带「撤销」的提示要延长到 8 秒以上；同时最多叠 3 条，其余排队。",
  "debug": "排查我的轻提示（aria-live、sonner）：重点看是否没有 live region 导致读屏永远不播报；自动关闭计时器是否在 hover / focus 时没有暂停；多条提示是否重叠而不是依次上移；退出动画是否和 DOM 移除抢时间导致闪一下；提示是否被 z-index 更低的弹窗盖住。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "role=\"status\""
   },
   {
    "k": "shadcn/ui",
    "v": "Toaster"
   },
   {
    "k": "Sonner",
    "v": "toast()"
   },
   {
    "k": "ARIA",
    "v": "aria-live=\"polite\""
   }
  ],
  "rel": [
   "web/scrim",
   "web/empty-state",
   "web/popover-dropdown-tooltip",
   "web/spring",
   "web/alert-callout-banner",
   "web/chat-bubble",
   "web/selection-toolbar"
  ],
  "kind": "panel",
  "hot": 100,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/toggle-group",
  "platform": "web",
  "zh": "切换组（分段控件）",
  "en": "Toggle Group (Segmented Control)",
  "api": "ToggleGroup",
  "tag": "一排连体的按钮，同一时刻只有一个生效",
  "aka": [
   "分段选择器",
   "按钮组",
   "segmented control",
   "view switcher"
  ],
  "def": "切换组是一排紧凑相连的按钮，作为同一个选择控件使用：单选形态就是分段控件，很适合立刻切换视图或模式（列表 / 网格、日 / 周 / 月）。它和标签页的区别在于语义——标签页是给不同的内容面板贴名字，切换组是改一个设置或呈现方式，内容本身还是同一块。",
  "phrases": [
   "日周月那样连在一起的一排按钮",
   "列表和网格视图的切换开关",
   "一排只有一个能亮的按钮"
  ],
  "parts": [
   {
    "n": "选中项（Selected toggle）",
    "c": "aria-checked",
    "g": "当前生效的那一段，用 aria-checked 或 aria-pressed 标注，不只靠底色。"
   },
   {
    "n": "分段分隔（Segment divider）",
    "c": "ToggleGroup",
    "g": "相邻按钮之间的细线或间隙，让它们看起来是连体而不是散开的按钮。"
   }
  ],
  "prompt": "做切换组：用 role=\"radiogroup\" 加 role=\"radio\" 与 aria-checked（或按钮加 aria-pressed），方向键在组内移动、Tab 只停在选中项；视觉上连体并共享圆角，选中段用浮起的白底或强调色；不要用它替代标签页。",
  "debug": "排查我的切换组：重点看键盘是否要 Tab 经过每一个按钮；选中态是否只用颜色表示；切换后图表或列表没有刷新；四段以上的长标签是否把按钮挤成两行；和标签页混用导致既有下划线又有浮起底色。现象是：",
  "code": [
   {
    "k": "Radix",
    "v": "ToggleGroup"
   },
   {
    "k": "ARIA",
    "v": "role=\"radiogroup\""
   },
   {
    "k": "ARIA",
    "v": "role=\"radio\""
   },
   {
    "k": "ARIA",
    "v": "aria-checked"
   },
   {
    "k": "shadcn/ui",
    "v": "ToggleGroup"
   }
  ],
  "rel": [
   "web/tabs",
   "web/switch-checkbox-radio",
   "macos/segmented-control",
   "web/badge-chip-pill",
   "web/choice-cards"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/truncation",
  "platform": "web",
  "zh": "文字截断",
  "en": "Truncation (Ellipsis & Line Clamp)",
  "api": "text-overflow: ellipsis",
  "tag": "文字放不下时用省略号收尾，单行、多行或中间",
  "aka": [
   "省略号截断",
   "多行截断",
   "ellipsis",
   "line clamp"
  ],
  "def": "文字截断有三种：单行末尾截断用 text-overflow: ellipsis；超过 N 行才截断用 line clamp；长文件名把中间省掉（名字…终稿.pdf）是中间截断，macOS 原生支持，网页要自己算。注意别把它和「更多」按钮的三点混淆——同样的点，完全不同的用途。可以悬停显示完整内容，但不要把全文塞进 title 属性当作唯一出路，触屏上根本看不到。",
  "phrases": [
   "文件名太长变成省略号",
   "卡片摘要只显示两行就截断",
   "中间省略的那种路径"
  ],
  "parts": [
   {
    "n": "末尾省略（End ellipsis）",
    "c": "text-overflow: ellipsis",
    "g": "单行截断：white-space: nowrap 加 overflow: hidden 加 text-overflow: ellipsis。"
   },
   {
    "n": "多行截断（Line clamp）",
    "c": "-webkit-line-clamp",
    "g": "-webkit-line-clamp 配 display: -webkit-box，超出部分隐藏并自动补 …。"
   },
   {
    "n": "中间截断（Middle truncation）",
    "c": "NSLineBreakMode.byTruncatingMiddle",
    "g": "保留文件名的开头和扩展名，中间换成 …，网页里需要用 JS 计算字符宽度。"
   },
   {
    "n": "渐隐截断（Fade-out）",
    "c": "mask-image",
    "g": "不画省略号，而是用 mask-image 让文字在末尾淡出，适合大标题。"
   }
  ],
  "prompt": "文字截断：单行用 text-overflow: ellipsis 并设置 min-width: 0（flex 子项必备），多行用 -webkit-line-clamp；完整内容要能通过悬停卡、点击展开或详情页获得，不要只靠 title 属性；中文不要用中间截断，除非是文件路径。",
  "debug": "排查我的截断：重点看 flex 子项是否因为 min-width: auto 而撑破容器、省略号不生效；多行 clamp 是否在 Safari 上因为 -webkit-box-orient 丢失而失效；被截断的元素是否失去可访问名称；省略号位置是否落在字间导致看起来像标点；截断后仍然可以聚焦但看不到内容。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "text-overflow: ellipsis"
   },
   {
    "k": "CSS",
    "v": "-webkit-line-clamp"
   },
   {
    "k": "CSS",
    "v": "white-space: nowrap"
   },
   {
    "k": "AppKit",
    "v": "NSLineBreakMode.byTruncatingMiddle"
   },
   {
    "k": "CSS",
    "v": "mask-image"
   }
  ],
  "rel": [
   "web/three-dots",
   "web/breadcrumbs",
   "web/marquee",
   "web/pagination",
   "web/scroll-edge-fade"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/waffle-menu",
  "platform": "web",
  "zh": "九宫格菜单",
  "en": "Waffle Menu (App Launcher)",
  "api": "<button aria-expanded aria-controls>",
  "tag": "角落那个九点按钮，点开是一整片应用图标",
  "aka": [
   "应用启动器",
   "九点图标",
   "waffle icon",
   "app switcher"
  ],
  "def": "九宫格菜单是角落里的一个九点按钮，点开后展开成一片应用图标的面板：Google 放在头像旁边，Microsoft 365 放在左上角，Atlassian 用四点。面板打开时按钮背后留一层浅色圆底表示「已开启」，点外部或按 Esc 关闭。它和三点（单个条目的操作）、三条线（页面导航）都不是一回事。",
  "phrases": [
   "Google 页面右上角那个九点",
   "点开是一堆应用图标的按钮",
   "那个九宫格排列的小图标"
  ],
  "parts": [
   {
    "n": "九点按钮（Waffle button）",
    "c": "<button aria-expanded>",
    "g": "触发按钮，带 aria-expanded 和 aria-controls，打开时保留浅色圆底。"
   },
   {
    "n": "应用面板（App panel）",
    "c": "<div popover>",
    "g": "展开的一片图标格子，role 用 menu 或 dialog，每格是一个链接加名称。"
   }
  ],
  "prompt": "做九宫格菜单：九点按钮带 aria-expanded / aria-controls 与 aria-label=\"应用\"，点击展开一格格带名称的应用图标，点击外部或 Esc 关闭并把焦点还给按钮；面板要能用方向键在图标间移动；不要把它做成站点主导航。",
  "debug": "排查我的九宫格：重点看图标没有文字标签导致分不清应用；面板打开后焦点是否被关在里面（如果它是菜单）；移动端是否铺满屏幕却没提供关闭；格子数量不是 9 的倍数时最后一行是否居中或错位；点击图标后是否跳转但面板没关。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<button aria-expanded aria-controls>"
   },
   {
    "k": "HTML",
    "v": "<div popover>"
   },
   {
    "k": "Material Symbols",
    "v": "apps"
   },
   {
    "k": "Fluent UI",
    "v": "WaffleIcon"
   },
   {
    "k": "Atlassian",
    "v": "<AppSwitcher>"
   }
  ],
  "rel": [
   "web/three-dots",
   "web/hamburger-menu",
   "web/popover-dropdown-tooltip",
   "web/header-navbar",
   "web/bento-grid",
   "web/account-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/alert",
  "platform": "macos",
  "zh": "警告弹窗",
  "en": "Alert",
  "api": "NSAlert · .alert(_:isPresented:actions:message:)",
  "tag": "带应用图标、一行粗体、取消/确定两个按钮的居中小窗",
  "aka": [
   "系统弹窗",
   "确认对话框",
   "NSAlert",
   "message box"
  ],
  "def": "macOS 的 Alert 是一个居中的小窗口：应用图标（警告时角上带黄色三角）、一行粗体的主消息、下面一行小字说明，然后是按钮，第一个添加的按钮会成为蓝色的默认按钮并响应回车。可以用 runModal() 让整个应用停下，也可以用 beginSheetModal(for:) 只挂在某个窗口上，从那个窗口的标题栏滑出来，像一张 Sheet。",
  "phrases": [
   "删除文件时弹出来的那个警告窗",
   "带应用图标和两个按钮的小窗",
   "问你要不要保存的那个框"
  ],
  "parts": [
   {
    "n": "带角标的图标（Badged app icon）",
    "c": "NSAlert.icon",
    "g": "应用图标，警告态会在角上叠一个黄色三角，让严重程度先于文字被感知。"
   },
   {
    "n": "主消息（Message text）",
    "c": "NSAlert.messageText",
    "g": "那行粗体，一句话说清问题，需要用户决策时写成问句。"
   },
   {
    "n": "说明文字（Informative text）",
    "c": "NSAlert.informativeText",
    "g": "粗体下方的小字，讲清后果，不要在这里重复标题。"
   },
   {
    "n": "不再提示复选框（Suppression checkbox）",
    "c": "NSAlert.showsSuppressionButton",
    "g": "「不再询问」那个勾，开启后要真的记住选择，否则用户下次会更烦。"
   },
   {
    "n": "默认按钮（Default button）",
    "c": "NSAlert.addButton(withTitle:)",
    "g": "第一个添加的按钮，获得强调色与回车键；取消按钮应该能响应 Esc。"
   }
  ],
  "prompt": "用 NSAlert（SwiftUI 用 .alert）做原生警告：先设 messageText 一句话主消息，再设 informativeText 说明后果，按钮用 addButton(withTitle:) 添加，第一个自动成为默认按钮并响应回车，标题为「取消」的按钮响应 Esc；需要注意节流时设 showsSuppressionButton = true 并在之后读取 suppressionButton.state。",
  "debug": "排查我的 macOS 警告框：重点看是否在主线程之外弹出；本来只想挂在某个窗口上却用了 runModal 卡住整个应用；默认按钮是否被设成了危险操作；没有恢复键盘焦点；连续触发时弹出一叠警告；本地化后按钮顺序错乱。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSAlert"
   },
   {
    "k": "SwiftUI",
    "v": ".alert(_:isPresented:actions:message:)"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.messageText"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.informativeText"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.showsSuppressionButton"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.addButton(withTitle:)"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.alertStyle"
   },
   {
    "k": "AppKit",
    "v": "NSAlert.beginSheetModal(for:completionHandler:)"
   }
  ],
  "rel": [
   "macos/sheet",
   "macos/save-panel",
   "macos/panel",
   "web/dialog-drawer-sheet",
   "web/alert-callout-banner"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/color-well",
  "platform": "macos",
  "zh": "颜色池",
  "en": "Color Well",
  "api": "NSColorWell · ColorPicker",
  "tag": "显示当前颜色、点开就是取色面板的小色块",
  "aka": [
   "颜色选择器按钮",
   "取色块",
   "NSColorWell",
   "color swatch",
   "颜色井"
  ],
  "def": "颜色池是一个小方色块，显示当前颜色，点击后可以换色。macOS 13 起它有三种样式：minimal（只有一个色块）、default、expanded（现代样式，色块旁边多一个箭头按钮）。点色块弹出快速取色浮层（色板网格加吸管），点箭头才打开完整的颜色面板。那个能把屏幕上任意像素取下来的吸管是独立的 API：NSColorSampler。",
  "phrases": [
   "设置里显示当前颜色的小方块",
   "点开能选色的那个色块",
   "旁边带个小箭头的颜色按钮"
  ],
  "parts": [
   {
    "n": "色块（Color swatch）",
    "c": "NSColorWell.color",
    "g": "显示当前颜色的方块本体，是整个控件的点击目标。"
   },
   {
    "n": "颜色面板按钮（Color-panel button）",
    "c": "NSColorWell.Style.expanded",
    "g": "expanded 样式多出来的那个箭头，点它打开完整颜色面板。"
   },
   {
    "n": "快速取色浮层（Quick popover）",
    "c": "NSColorWell.colorWellStyle",
    "g": "点色块弹出的色板网格，带吸管，适合快速挑一个常用色。"
   },
   {
    "n": "屏幕吸管（Color sampler）",
    "c": "NSColorSampler",
    "g": "NSColorSampler().show { color in … }，一行代码取屏幕上任意位置的颜色。"
   }
  ],
  "prompt": "用原生 NSColorWell（SwiftUI 用 ColorPicker）：colorWellStyle = .expanded 时点色块打开快速色板浮层、点箭头打开完整 NSColorPanel；需要从屏幕任意位置取色时单独用 NSColorSampler().show { color in … }；支持透明度时设置 supportsAlpha。",
  "debug": "排查我的颜色池：重点看选色后是否只更新了色块却没有真正应用颜色；深色背景下浅色色块是否看不出边界；透明度是否被静默丢弃；吸管取样在 Retina 屏上是否坐标偏移；expanded 样式在旧系统上是否退化成一个光秃秃的方块。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSColorWell"
   },
   {
    "k": "SwiftUI",
    "v": "ColorPicker"
   },
   {
    "k": "AppKit",
    "v": "NSColorWell.colorWellStyle"
   },
   {
    "k": "AppKit",
    "v": "NSColorWell.color"
   },
   {
    "k": "AppKit",
    "v": "NSColorSampler"
   },
   {
    "k": "AppKit",
    "v": "NSColorWell.supportsAlpha"
   }
  ],
  "rel": [
   "macos/popover",
   "macos/popup-pulldown-combo",
   "macos/panel"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/column-view",
  "platform": "macos",
  "zh": "分栏视图",
  "en": "Column View (Browser)",
  "api": "NSBrowser · NavigationSplitView",
  "tag": "访达里一级一级往右展开的那排窄列",
  "aka": [
   "访达分栏视图",
   "米勒列",
   "NSBrowser",
   "Miller columns"
  ],
  "def": "分栏视图是一种层级浏览器：选中一个分支，它的子项就在右边新开一列，已经展开的上级层级同时保持可见，所以路径是「摊在空间里」的，而不只是文字。访达的分栏视图就是最熟悉的例子。AppKit 里对应的原生控件是 NSBrowser；SwiftUI 的 NavigationSplitView 只是个近似拼法，不是同一个东西。",
  "phrases": [
   "访达里一列一列往右点的视图",
   "每级文件夹都开一列的那种浏览",
   "右边不断展开的三栏文件浏览"
  ],
  "parts": [
   {
    "n": "层级列（Path column）",
    "c": "NSBrowser",
    "g": "每一级一列，用 NSBrowser 实现，列宽可以拖动调整。"
   },
   {
    "n": "展开箭头（Branch indicator）",
    "c": "NSBrowserCell.isLeaf",
    "g": "行尾那个小箭头，非叶子节点才有，表示可以继续往右展开。"
   },
   {
    "n": "选中路径（Selected path）",
    "c": "NSBrowser.path()",
    "g": "每列中高亮的那一行，合起来就是当前所在路径。"
   }
  ],
  "prompt": "用 NSBrowser + NSBrowserCell 做访达式分栏视图：选中非叶子行时立刻在它右侧新建一列展示子项，并保留左侧所有上级列可见；叶子节点用 isLeaf 标出、不再有展开箭头；不要用扁平的列表或单栏 sidebar+detail 冒充它。",
  "debug": "排查我的分栏视图：重点看列数增加后是否横向滚动而不是压缩列宽；选中右侧较深层级时左边各级是否同步高亮；数据源变化后是否刷新了整棵树；键盘能否用左右方向键在各列之间移动；最后一列内容为空时是否仍占位。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSBrowser"
   },
   {
    "k": "AppKit",
    "v": "NSBrowserCell"
   },
   {
    "k": "SwiftUI",
    "v": "NavigationSplitView"
   }
  ],
  "rel": [
   "macos/outline-view",
   "macos/sidebar",
   "macos/scroll-view",
   "macos/disclosure-triangle",
   "web/data-table",
   "macos/path-bar"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/combo-button",
  "platform": "macos",
  "zh": "组合按钮",
  "en": "Combo Button",
  "api": "NSComboButton · Button + Menu",
  "tag": "一半立刻执行，一半展开相关备选动作的按钮",
  "aka": [
   "分体按钮",
   "主操作加菜单",
   "NSComboButton",
   "split button"
  ],
  "def": "组合按钮把两个目标拼在一起：主体部分立刻执行默认动作，旁边那个小箭头展开相关备选动作。它和弹出按钮不同——弹出按钮显示的是当前选中的值；也不同于下拉按钮——下拉按钮整块都是菜单，没有单独的主操作区。NSComboButton 从 macOS 13 起可用。",
  "phrases": [
   "右边带小箭头的主按钮",
   "点主体直接执行、点箭头有更多选项",
   "分体式的保存按钮"
  ],
  "parts": [
   {
    "n": "主操作区（Primary action）",
    "c": "NSComboButton.action",
    "g": "左侧那半，点它立刻执行默认动作，不需要再确认菜单。"
   },
   {
    "n": "菜单展开区（Menu disclosure）",
    "c": "NSComboButton.menu",
    "g": "右侧带箭头的那半，单独一个点击目标，展开相关的其他动作。"
   },
   {
    "n": "分割线（Split divider）",
    "c": "NSComboButton.Style.split",
    "g": "两半之间那条细线，用 split 样式时才有，明确告诉用户这是两个区域。"
   }
  ],
  "prompt": "用 NSComboButton（macOS 13+）的 split 样式做组合按钮：主区域点击立刻执行默认动作，右侧箭头区域展开 NSMenu；不要用弹出按钮（那是显示当前值的）或下拉按钮（整块都是菜单）来代替。",
  "debug": "排查我的组合按钮：重点看两个区域的点击是否分不清（没有分割线或热区重叠）；主操作是否被误做成打开菜单；菜单里的默认项和主按钮动作不一致；键盘回车是否触发了错误的一半；窄工具栏里文字被截断后箭头是否消失。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSComboButton"
   },
   {
    "k": "AppKit",
    "v": "NSComboButton.Style.split"
   },
   {
    "k": "SwiftUI",
    "v": "Button + Menu"
   }
  ],
  "rel": [
   "macos/popup-pulldown-combo",
   "macos/toolbar",
   "macos/context-menu"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/context-menu",
  "platform": "macos",
  "zh": "右键菜单",
  "en": "Context Menu",
  "api": "NSMenu · View.contextMenu(menuItems:)",
  "tag": "在某个对象上右键或 Control 点，就地弹出的动作菜单",
  "aka": [
   "上下文菜单",
   "快捷菜单",
   "NSMenu",
   "right-click menu"
  ],
  "def": "右键菜单只列出与指针下那个对象相关的动作，由次要点击（右键）或 Control + 点击在点击位置附近弹出。内容由标准菜单项、分隔线、快捷键提示和子菜单组成。它和下拉菜单的区别是触发方式：下拉菜单有一个看得见的控件、用左键打开；右键菜单直接从内容本身唤出。",
  "phrases": [
   "右键文件弹出来的那列操作",
   "Control 点一下出现的菜单",
   "复制粘贴所在的那个小菜单"
  ],
  "parts": [
   {
    "n": "选中高亮（Selection highlight）",
    "c": "NSMenuItem",
    "g": "指针下那一项的蓝色条，键鼠共用同一个高亮。"
   },
   {
    "n": "分隔项（Separator item）",
    "c": "NSMenuItem.separator()",
    "g": "把动作分组的细线，用 NSMenuItem.separator() 而不是画一条自定义线。"
   },
   {
    "n": "快捷键提示（Key equivalent）",
    "c": "NSMenuItem.keyEquivalent",
    "g": "菜单项右侧显示的 ⌘C 之类，必须和真正绑定的快捷键一致。"
   },
   {
    "n": "子菜单指示（Submenu indicator）",
    "c": "NSMenuItem.submenu",
    "g": "行尾的箭头，指向下一级菜单，悬停片刻就会展开。"
   }
  ],
  "prompt": "用 NSMenu（SwiftUI 用 .contextMenu）做右键菜单：只放与当前对象相关的动作，用 NSMenuItem.separator() 分组，每项标注正确的 key equivalent；不可用的动作要禁用而不是隐藏；菜单要在点击位置附近弹出并保持在屏幕内。",
  "debug": "排查我的右键菜单：重点看空白处右键是否弹出了对象菜单；菜单项是否在没有选中内容时仍可点；快捷键提示和实际绑定不一致；子菜单在屏幕边缘弹出到屏幕外；右键菜单和主菜单栏的同名项行为不同。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSMenu"
   },
   {
    "k": "SwiftUI",
    "v": "View.contextMenu(menuItems:)"
   },
   {
    "k": "AppKit",
    "v": "NSView.menu"
   },
   {
    "k": "AppKit",
    "v": "NSMenuItem"
   }
  ],
  "rel": [
   "macos/popover",
   "macos/popup-pulldown-combo",
   "macos/menu-bar-extra",
   "macos/focus-ring",
   "web/cascading-menus",
   "macos/dock",
   "web/selection-toolbar"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/disclosure-triangle",
  "platform": "macos",
  "zh": "展开三角",
  "en": "Disclosure Triangle",
  "api": "NSOutlineView · DisclosureGroup",
  "tag": "列表行左侧那个小三角，点它展开或收起子层级",
  "aka": [
   "折叠三角",
   "层级展开箭头",
   "NSOutlineView",
   "expand triangle"
  ],
  "def": "展开三角是层级列表行或分组标题左侧那个小三角：收起时指向右侧，展开时转向下方。它和网页里的手风琴是同一类交互，但更紧凑、只占一个字符的位置，所以经常出现在大纲视图和侧边栏里。NSOutlineView 会为可展开的行自动提供它，SwiftUI 里对应的模式是 DisclosureGroup。",
  "phrases": [
   "列表左边那个能转的小三角",
   "点开后下面出现子项的那个箭头",
   "访达树形列表里的三角"
  ],
  "parts": [
   {
    "n": "展开指示（Disclosure indicator）",
    "c": "NSButton.BezelStyle.disclosure",
    "g": "三角本身，收起时朝右、展开时朝下，用 NSButton.BezelStyle.disclosure。"
   },
   {
    "n": "收起状态（Collapsed state）",
    "c": "DisclosureGroup(isExpanded:content:label:)",
    "g": "子项全部隐藏，三角朝右，此时整行仍要能被聚焦。"
   },
   {
    "n": "展开状态（Expanded state）",
    "c": "DisclosureGroup(isExpanded:content:label:)",
    "g": "子项缩进出现在下方，标题与三角同时转向，并保留展开状态记忆。"
   }
  ],
  "prompt": "用 NSOutlineView 的行展开控件（或 SwiftUI DisclosureGroup）实现展开三角：收起时三角朝右、展开时朝下，点击或右方向键展开、左方向键收起；展开状态在数据刷新后保持；叶子节点不显示三角。",
  "debug": "排查我的展开三角：重点看展开后子项缩进是否和父项对齐；数据刷新后展开状态是否被重置；键盘左右键是否不能展开收起；三角的可点击区域是否只有几个像素；展开时列表是否跳到顶部而不是保持当前行位置。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSOutlineView"
   },
   {
    "k": "SwiftUI",
    "v": "DisclosureGroup"
   },
   {
    "k": "AppKit",
    "v": "NSButton.BezelStyle.disclosure"
   }
  ],
  "rel": [
   "macos/sidebar",
   "web/accordion",
   "macos/context-menu"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/dock",
  "platform": "macos",
  "zh": "程序坞",
  "en": "Dock",
  "api": "NSDockTile",
  "tag": "Mac 屏幕下方那条应用图标栏，带小圆点和分隔线",
  "aka": [
   "Mac 程序坞",
   "应用坞",
   "NSDockTile",
   "app dock"
  ],
  "def": "程序坞里先是常驻的应用图标，一条细线之后是没被固定、但当前打开的 App，再之后是最多三个建议/最近使用项；第二条分隔线之后是文件夹（堆栈）和废纸篓。整条栏由系统绘制：App 只能控制自己那一个图标（NSDockTile）、右键的 Dock 菜单，以及自己有没有 Dock 图标。",
  "phrases": [
   "Mac 底下那条图标栏",
   "图标下面有小圆点的那个栏",
   "带分隔线和废纸篓的 Dock"
  ],
  "parts": [
   {
    "n": "运行指示点（Open-app dot）",
    "c": "",
    "g": "图标下方的小圆点，表示这个 App 正在运行。"
   },
   {
    "n": "分隔线（Divider）",
    "c": "",
    "g": "常驻应用和打开的临时应用之间的那条细线，也是废纸篓之前的线。"
   },
   {
    "n": "最近使用区（Recent apps）",
    "c": "",
    "g": "没有固定但最近打开的应用，最多三个，可关闭。"
   },
   {
    "n": "堆栈（Stack）",
    "c": "",
    "g": "放在 Dock 里的文件夹，点击展开为扇形或网格。"
   }
  ],
  "prompt": "Dock 相关只能用 AppKit：通过 NSApplication.dockTile 设置图标角标和应用徽章，用 applicationDockMenu(_:) 提供右键菜单；不想有 Dock 图标时把 activationPolicy 设为 .accessory。不要试图绘制或改系统 Dock 本身的布局。",
  "debug": "排查我的 Dock 集成：重点看改完 badgeLabel 后是否立刻调用 display()；App 在后台时 Dock 菜单是否还显示着无效项；activationPolicy 切换后窗口焦点是否丢失；自定义 Dock 图标退回默认；多个窗口时点击 Dock 图标是否打开了错误窗口。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSDockTile"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.dockTile"
   },
   {
    "k": "AppKit",
    "v": "NSApplicationDelegate.applicationDockMenu(_:)"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.ActivationPolicy.accessory"
   }
  ],
  "rel": [
   "macos/dock-badge",
   "macos/menu-bar",
   "macos/context-menu",
   "macos/traffic-lights",
   "macos/menu-bar-extra"
  ],
  "kind": "window",
  "hot": 66,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/dock-badge",
  "platform": "macos",
  "zh": "程序坞标记",
  "en": "Dock Badge",
  "api": "NSDockTile.badgeLabel",
  "tag": "叠在程序坞图标上的那个红色数字或短标签",
  "aka": [
   "Dock 红点",
   "图标角标",
   "badgeLabel",
   "notification badge"
  ],
  "def": "程序坞标记是叠在 App 程序坞图标上的小红色标签，通常显示未读数或待办数，也可以是短状态文字。它属于 App 的 NSDockTile，设完要调 display() 才会立即刷新。如果想让用户注意到，还有一个更打断的手段——请求用户注意（图标跳动），那个要省着用。",
  "phrases": [
   "Dock 上图标右上角的红色数字",
   "显示未读消息数的那个角标",
   "应用图标上冒出来的小红点"
  ],
  "parts": [
   {
    "n": "角标文字（Badge label）",
    "c": "NSDockTile.badgeLabel",
    "g": "红色小标签里的内容，数字不要超过两三位，也可以写状态短词。"
   },
   {
    "n": "请求注意（Attention bounce）",
    "c": "NSApplication.requestUserAttention(_:)",
    "g": "图标跳几下，比角标更强硬，只在确实需要立刻处理时用。"
   }
  ],
  "prompt": "用 NSApp.dockTile.badgeLabel = \"3\" 设置程序坞标记，设完调用 dockTile.display() 立即刷新；全部读完后把它设为 nil 清除；需要更强提醒时用 requestUserAttention(.informationalRequest)，不要每次都让图标跳。",
  "debug": "排查我的系统托盘角标：重点看设置后是否没有调用 display() 导致不刷新；清零时是否设成了空字符串而不是 nil（会留一个空红点）；数字过大没做截断把图标挤变形；在 macOS 26 上角标是否被系统通知中心抢走了显示；后台线程更新 UI 导致崩溃。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSDockTile.badgeLabel"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.dockTile"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.requestUserAttention(_:)"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.RequestUserAttentionType"
   }
  ],
  "rel": [
   "macos/dock",
   "web/badge-chip-pill",
   "macos/menu-bar-extra",
   "web/toast"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/focus-ring",
  "platform": "macos",
  "zh": "焦点环",
  "en": "Focus Ring",
  "api": "NSView.focusRingType · View.focusable(_:)",
  "tag": "当前接受键盘输入的控件外面那圈蓝色光晕",
  "aka": [
   "键盘焦点框",
   "聚焦光晕",
   "focus halo",
   "keyboard focus ring"
  ],
  "def": "焦点环是当前接收键盘输入的控件外面那圈强调色（通常是蓝色）光晕。文本框默认就能获得焦点；打开「全键盘控制」之后，Tab 键还能把焦点移到按钮、弹出按钮这类控件上。当你发现某个控件按 Tab 根本跳不到，问题通常不是焦点环没画，而是它压根没进 Tab 顺序。",
  "phrases": [
   "按 Tab 时控件外面那圈蓝光",
   "键盘操作时高亮的那个按钮",
   "Mac 上那个蓝色的焦点框"
  ],
  "parts": [
   {
    "n": "第一响应者（First responder）",
    "c": "NSWindow.firstResponder",
    "g": "当前接收键盘事件的那个视图，用 NSWindow.firstResponder / makeFirstResponder 管理。"
   }
  ],
  "prompt": "不要自己画焦点环：让 AppKit 的 focusRingType 生效，用 makeFirstResponder 正确转移第一响应者；自绘控件要么继承可聚焦行为，要么显式实现焦点绘制；确保全键盘控制开启后 Tab 顺序符合阅读顺序。",
  "debug": "排查我的焦点环：重点看是否设了 focusRingType = .none 却没补替代视觉；Tab 是否跳过了某些按钮（需要全键盘控制或可聚焦设置）；自定义绘制的控件是否没有告诉系统自己可聚焦；焦点环在深色背景上是否看不见；弹窗关闭后第一响应者是否丢失。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSView.focusRingType"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.makeFirstResponder(_:)"
   },
   {
    "k": "AppKit",
    "v": "NSFocusRingType"
   },
   {
    "k": "SwiftUI",
    "v": "View.focusable(_:)"
   },
   {
    "k": "SwiftUI",
    "v": "FocusState"
   }
  ],
  "rel": [
   "macos/segmented-control",
   "macos/stepper",
   "macos/traffic-lights",
   "web/focus-ring-web"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 }
]
);
