/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "macos/segmented-control",
  "platform": "macos",
  "zh": "分段控件",
  "en": "Segmented Control",
  "api": "NSSegmentedControl · PickerStyle.segmented",
  "tag": "一排连在一起的小按钮，当前段按下去或填色",
  "aka": [
   "分段选择器",
   "连体按钮组",
   "segmented picker",
   "button group"
  ],
  "def": "分段控件把少量相关选项收进一排连体按钮里，选中的那一段呈现按下或填充的外观，让当前模式一眼可见。NSSegmentedControl 还能配成多选或瞬时触发模式，但一旦允许同时选中多段，它就不再是「三选一」的分段控件了——那时候应该考虑用复选框或开关。",
  "phrases": [
   "工具栏上那排连在一起的按钮",
   "日周月那样的一段一段",
   "当前模式高亮的那种切换条"
  ],
  "parts": [
   {
    "n": "选中段（Selected segment）",
    "c": "NSSegmentedControl.selectedSegment",
    "g": "当前生效的那一段，用 selectedSegment 控制，并给每段合适的宽度与图标。"
   },
   {
    "n": "分段分隔（Segment divider）",
    "c": "NSSegmentedControl",
    "g": "段与段之间的分隔，让它们看起来是连体控件而不是独立按钮。"
   }
  ],
  "prompt": "用 NSSegmentedControl（SwiftUI 用 .pickerStyle(.segmented)）做模式切换：默认 trackingMode 为单选，段数控制在 2–5；每段给出文字或图标，选中段用填充外观；需要执行动作而不是选值时不要用分段控件。",
  "debug": "排查我的分段控件：重点看段宽随文字变化导致整排跳动；选中状态和实际模式不同步；段数太多时被压缩到看不清标签；用图标代替文字但没有 tooltip 或无障碍标签；切到别的窗口回来后选中段被重置。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSSegmentedControl"
   },
   {
    "k": "SwiftUI",
    "v": "PickerStyle.segmented"
   },
   {
    "k": "AppKit",
    "v": "NSSegmentedControl.trackingMode"
   },
   {
    "k": "SwiftUI",
    "v": "View.pickerStyle(_:)"
   }
  ],
  "rel": [
   "macos/toolbar",
   "web/tabs",
   "web/toggle-group",
   "macos/focus-ring",
   "web/choice-cards"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/sheet",
  "platform": "macos",
  "zh": "窗口附着面板（Sheet）",
  "en": "Sheet",
  "api": "NSWindow.beginSheet(_:completionHandler:) · View.sheet(isPresented:onDismiss:content:)",
  "tag": "从某个窗口标题栏滑出、只挡住这个窗口的模态面板",
  "aka": [
   "窗口模态面板",
   "下滑面板",
   "attached sheet",
   "document modal"
  ],
  "def": "窗口附着面板是挂在某一个窗口上的模态面板，传统上从那个窗口的标题栏滑出来。它挡住父窗口的交互，但同一 App 的其他窗口仍然可以用；App 级模态对话框不一样，它会卡住整个应用，而且视觉上不依附于任何文档窗口。同一件事该用哪个，取决于你想锁住的是一个文档还是整个 App。",
  "phrases": [
   "从窗口顶部滑出来的那个面板",
   "只挡住当前窗口的对话框",
   "另存为时从标题栏下来的那块"
  ],
  "parts": [
   {
    "n": "变暗层（Dimming layer）",
    "c": "View.sheet(isPresented:content:)",
    "g": "窗口附着面板出现时父窗口整体变暗，提示「这个窗口暂时不能操作」。"
   }
  ],
  "prompt": "需要模态确认或表单时用 NSWindow.beginSheet(_:completionHandler:)（SwiftUI 用 .sheet）挂在发起它的那个窗口上，结束时用 endSheet(_:returnCode:) 关闭；不要因为偷懒就用 runModal 卡住整个 App。",
  "debug": "排查我的窗口附着面板：重点看父窗口是否还能被点击；窗口附着面板关闭后父窗口是否没有恢复第一响应者；在窗口附着面板里再弹窗口附着面板导致层级乱；多个窗口同时各有一个窗口附着面板时状态串台；窗口附着面板高度随内容变化时是否抖动。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSWindow.beginSheet(_:completionHandler:)"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.endSheet(_:returnCode:)"
   },
   {
    "k": "SwiftUI",
    "v": "View.sheet(isPresented:onDismiss:content:)"
   },
   {
    "k": "AppKit",
    "v": "NSApplication.runModal(for:)"
   }
  ],
  "rel": [
   "macos/alert",
   "macos/panel",
   "web/scrim",
   "web/dialog-drawer-sheet",
   "macos/focus-ring",
   "macos/rule-editor"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/sidebar",
  "platform": "macos",
  "zh": "侧边栏",
  "en": "Sidebar (Source List)",
  "api": "NSSplitViewController · NavigationSplitView",
  "tag": "窗口最左边那列半透明导航，按分组列出目的地",
  "aka": [
   "源列表",
   "左侧导航栏",
   "source list",
   "navigation sidebar",
   "边栏"
  ],
  "def": "侧边栏是 App 最左侧的导航列，访达和邮件都用它把目的地按分组组织起来。AppKit 把这种列表外观叫源列表（source list），现代 SwiftUI 一般用 NavigationSplitView 加 .sidebar 的列表样式来实现。它可以单独折叠，主内容随之变宽；还应该记住用户上次的宽度和是否折叠。",
  "phrases": [
   "访达左边那列收藏和标签",
   "邮件左边的邮箱列表",
   "能折叠的左侧导航栏"
  ],
  "parts": [
   {
    "n": "源列表样式（Source-list style）",
    "c": "NSTableView.Style.sourceList",
    "g": "更紧凑的行高、分组标题和半透明底，用 .sourceList 表格样式。"
   },
   {
    "n": "分组标题（Section header）",
    "c": "NSOutlineViewDelegate.outlineView(_:isGroupItem:)",
    "g": "「收藏」「标签」这类小标题，用 isGroupItem 标记，不可选中。"
   },
   {
    "n": "选中胶囊（Selection pill）",
    "c": "NSTableRowView.isSelected",
    "g": "选中行背后的圆角高亮，窗口失焦时应该变成灰色。"
   },
   {
    "n": "侧边栏开关（Sidebar toggle）",
    "c": "NSSplitViewController.toggleSidebar(_:)",
    "g": "工具栏左上角那个按钮，toggleSidebar(_:)，带快捷键。"
   }
  ],
  "prompt": "用 NavigationSplitView（或 NSSplitViewController 的 sidebar item）做侧边栏：行用 source list 样式，分组标题不可选，选中行有胶囊高亮；支持 ⌘⌃S 折叠并记住宽度；侧边栏背景使用 vibrancy 材质而不是纯色。",
  "debug": "排查我的侧边栏：重点看折叠后主内容是否没有占满宽度；窗口失焦时选中胶囊是否还是蓝色；侧边栏滚动条是否盖住了圆角选中态；深色模式下 vibrancy 材质上的文字对比度是否不足；侧边栏展开宽度在重启后被重置。现象是：",
  "code": [
   {
    "k": "SwiftUI",
    "v": "NavigationSplitView"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewController"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewItem(sidebarWithViewController:)"
   },
   {
    "k": "AppKit",
    "v": "NSTableView.Style.sourceList"
   },
   {
    "k": "SwiftUI",
    "v": "ListStyle.sidebar"
   }
  ],
  "rel": [
   "macos/inspector",
   "macos/toolbar",
   "macos/vibrancy",
   "macos/disclosure-triangle"
  ],
  "kind": "window",
  "hot": 74,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/slider",
  "platform": "macos",
  "zh": "滑块",
  "en": "Slider",
  "api": "NSSlider · Slider(value:in:step:)",
  "tag": "沿轨道拖动的圆钮，用来在一个范围里取值",
  "aka": [
   "拖动条",
   "进度滑块",
   "NSSlider",
   "track bar"
  ],
  "def": "那个圆是滑块（knob），下面那道槽是轨道（track），从起点到滑块之间那段会被强调色填充。连续滑块可以在范围内取任意值；给它加上刻度线（下面那些小竖线）并设 allowsTickMarkValuesOnly，滑块就只会在固定档位之间跳。别把它和播放器的进度条混为一谈——那个叫 scrubber。",
  "phrases": [
   "可以左右拖的圆点",
   "调音量的那个滑条",
   "下面带刻度的拖动条"
  ],
  "parts": [
   {
    "n": "滑块（Knob）",
    "c": "NSSlider.knobThickness",
    "g": "可拖动的圆钮，触屏或辅助设备上命中区域要远大于视觉尺寸。"
   },
   {
    "n": "已填充轨道（Filled track）",
    "c": "Slider + .tint",
    "g": "起点到滑块之间那段强调色，用来快速读出当前值的比例。"
   },
   {
    "n": "轨道（Track）",
    "c": "NSSlider.SliderType.linear",
    "g": "整条槽，点击轨道空白处通常会让滑块跳过去，也可能只是翻页，取决于实现。"
   },
   {
    "n": "刻度线（Tick marks）",
    "c": "NSSlider.numberOfTickMarks",
    "g": "轨道下方的短竖线，配合 allowsTickMarkValuesOnly 让取值吸附到档位。"
   }
  ],
  "prompt": "用 NSSlider（SwiftUI 用 Slider）做值选择：设置 minValue/maxValue 与合适的 tick 数，需要吸附时设 allowsTickMarkValuesOnly = true；旁边配一个可输入的数值框让用户能精确输入；键盘焦点在滑块上时用方向键增减。",
  "debug": "排查我的滑块：重点看拖动时数值显示是否和滑块位置不同步；点击轨道时滑块是跳过去还是翻页，和用户预期不一致；触屏命中区域太小；滑块在深色主题下几乎看不到；数值超出范围时没有夹紧导致越界。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSSlider"
   },
   {
    "k": "SwiftUI",
    "v": "Slider(value:in:step:)"
   },
   {
    "k": "AppKit",
    "v": "NSSlider.numberOfTickMarks"
   },
   {
    "k": "AppKit",
    "v": "NSSlider.allowsTickMarkValuesOnly"
   },
   {
    "k": "AppKit",
    "v": "NSSlider.tickMarkPosition"
   },
   {
    "k": "AppKit",
    "v": "NSSlider.isContinuous"
   }
  ],
  "rel": [
   "macos/stepper",
   "macos/level-indicator",
   "macos/segmented-control",
   "web/comparison-slider"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/split-view",
  "platform": "macos",
  "zh": "分栏视图",
  "en": "Split View",
  "api": "NSSplitView · NavigationSplitView",
  "tag": "一个窗口里被可拖动分割线分开的几块面板",
  "aka": [
   "分栏面板",
   "可拖动分隔",
   "split pane",
   "NSSplitView"
  ],
  "def": "分栏视图把一个窗口区域切成两块或更多可以各自调整大小的面板。它们之间那条线在可以拖动时叫分栏分隔条（splitter），不是装饰性分隔线——这个区别很重要，因为能拖的东西必须有正确的指针和足够的命中区域。侧边栏是其中一种特殊面板，它可以折叠，其余面板随之变宽。",
  "phrases": [
   "窗口中间可以拖动的那条分割线",
   "左边列表右边内容的分栏",
   "能自己调宽度的两块面板"
  ],
  "parts": [
   {
    "n": "面板（Split-view item）",
    "c": "NSSplitViewItem",
    "g": "每一块面板，可以设最小 / 最大宽度和是否能折叠。"
   },
   {
    "n": "分栏分隔条（Splitter）",
    "c": "NSSplitView.dividerThickness",
    "g": "中间那条可拖动的线，dividerThickness 控制粗细，指针要变成 resize。"
   },
   {
    "n": "折叠行为（Collapse behavior）",
    "c": "NSSplitViewItem.collapseBehavior",
    "g": "侧边栏折叠时主内容如何扩展，collapseBehavior 决定。"
   },
   {
    "n": "跟随分隔的工具栏项（Tracking separator）",
    "c": "NSTrackingSeparatorToolbarItem",
    "g": "工具栏上那条跟着分栏线移动的竖线，让工具栏和内容对齐。"
   }
  ],
  "prompt": "用 NSSplitViewController / NSSplitViewItem（或 SwiftUI NavigationSplitView）做分栏：分隔条可拖动并有正确的 resize 指针，面板设最小宽度防止被拖没；侧边栏可折叠且记住宽度；拖动时实时更新而不是松手才跳。",
  "debug": "排查我的分栏：重点看分隔条能否拖到 0 宽把面板拖消失；窗口变窄时两侧内容互相挤压导致截断；拖动过程中内容是否重排卡顿；折叠后工具栏的分隔线没有跟着动；多分栏时最右侧面板宽度不受控。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSSplitView"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewItem"
   },
   {
    "k": "SwiftUI",
    "v": "NavigationSplitView"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewController"
   }
  ],
  "rel": [
   "macos/sidebar",
   "macos/inspector",
   "macos/toolbar",
   "macos/window",
   "web/comparison-slider"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/stepper",
  "platform": "macos",
  "zh": "步进器",
  "en": "Stepper",
  "api": "NSStepper · Stepper",
  "tag": "一对小小的上下箭头，按固定步长加减一个数值",
  "aka": [
   "上下箭头",
   "数值步进",
   "NSStepper",
   "incrementer"
  ],
  "def": "步进器是一对堆叠的小箭头，按固定步长增加或减少一个值。它一般挨着一个数字输入框，让用户既能直接输入精确值，也能一格一格地调。箭头的可用状态要正确反映最小值/最大值；按住箭头时应该连续步进，但速度别快到失控。",
  "phrases": [
   "输入框右边那对上下小箭头",
   "点一下加一的那个控件",
   "调整数量用的上下三角"
  ],
  "parts": [
   {
    "n": "增加按钮（Increment）",
    "c": "NSStepper.increment",
    "g": "上箭头，按 increment 步长加上去；到达 maxValue 时应当禁用。"
   },
   {
    "n": "减少按钮（Decrement）",
    "c": "NSStepper.increment",
    "g": "下箭头，到 minValue 时禁用；按住时连续步进。"
   }
  ],
  "prompt": "用 NSStepper（SwiftUI 用 Stepper）配合一个数值输入框：设 minValue / maxValue / increment，到边界时禁用对应箭头；输入框和步进器共享同一个值并即时同步；按住箭头连续步进时要让数值跟着更新。",
  "debug": "排查我的步进器：重点看输入框里手改的数字没有同步给步进器；到边界后箭头仍可点导致越界；按住时步进速度太快；小数步长显示成 1.7999999；键盘上下键在输入框里失效。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSStepper"
   },
   {
    "k": "SwiftUI",
    "v": "Stepper"
   },
   {
    "k": "AppKit",
    "v": "NSStepper.increment"
   },
   {
    "k": "AppKit",
    "v": "NSStepper.minValue"
   },
   {
    "k": "AppKit",
    "v": "NSStepper.maxValue"
   }
  ],
  "rel": [
   "macos/slider",
   "macos/focus-ring",
   "macos/segmented-control",
   "macos/popup-pulldown-combo",
   "web/steps",
   "web/time-pickers",
   "web/number-animations"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/token-field",
  "platform": "macos",
  "zh": "令牌栏（Token Field）",
  "en": "Token Field",
  "api": "NSTokenField",
  "tag": "把输入的文字变成一个个可删除圆角令牌的输入框",
  "aka": [
   "收件人输入框",
   "标签输入",
   "NSTokenField",
   "pill input",
   "令牌输入框",
   "标签输入框"
  ],
  "def": "令牌栏会把识别出来的文字片段变成一个个独立的圆角令牌，就像写邮件时的收件人栏。每个令牌是一个值，可以被单独选中、编辑或删除，而不是整框当纯文本处理。AppKit 提供令牌样式、自动补全和表示值转换；网页里对应的东西是 tags input 或 chip 输入框。",
  "phrases": [
   "写邮件时收件人变成一个个小方块",
   "输入完就变成一个标签的输入框",
   "可以单个删除的那种输入框"
  ],
  "parts": [
   {
    "n": "令牌块（Token capsule）",
    "c": "NSTokenField.TokenStyle",
    "g": "一个值显示成的圆角小块，选中时有高亮，退格可以删除。"
   },
   {
    "n": "选中令牌（Selected token）",
    "c": "NSTokenField",
    "g": "被选中的令牌，方向键可以在令牌间移动、回车进入编辑。"
   }
  ],
  "prompt": "用 NSTokenField 做令牌输入：输入分隔符（逗号、回车）后把文本转成令牌，令牌可单独选中与删除，支持自动补全；底层保存结构化的值数组而不是一整段字符串；重复值要合并或提示。",
  "debug": "排查我的令牌输入：重点看删除一个令牌后光标位置错乱；中文输入法组字期间回车把半个词变成令牌；粘贴多个邮箱时没有拆分成多个令牌；重复令牌没有去重；令牌过多时输入框不换行而是横向撑开。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSTokenField"
   },
   {
    "k": "AppKit",
    "v": "NSTokenField.TokenStyle"
   },
   {
    "k": "AppKit",
    "v": "NSTokenFieldDelegate"
   }
  ],
  "rel": [
   "macos/search-field",
   "macos/popup-pulldown-combo",
   "web/badge-chip-pill",
   "web/multi-select"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/toolbar",
  "platform": "macos",
  "zh": "工具栏",
  "en": "Toolbar (Unified Title Bar)",
  "api": "NSToolbar · View.toolbar(content:)",
  "tag": "和标题栏合并成一行的那排窗口操作按钮",
  "aka": [
   "窗口工具栏",
   "统一标题栏",
   "window toolbar",
   "unified toolbar"
  ],
  "def": "工具栏放的是这个窗口的主要动作，在统一标题栏样式下，它和窗口标题共用最上面那一行。原生的工具栏项会自动参与 macOS 的间距、可用性校验、自定义和溢出规则——窗口变窄时多余项会被收进一个 chevron 菜单，而不是被压扁。标题栏和内容之间还可以有一条分隔线。",
  "phrases": [
   "窗口标题旁边那排按钮",
   "和标题在同一行的操作栏",
   "窗口变窄会收进箭头里的那些按钮"
  ],
  "parts": [
   {
    "n": "工具栏项（Toolbar item）",
    "c": "NSToolbarItem",
    "g": "一个按钮或控件，有图标、标签和唯一的标识符。"
   },
   {
    "n": "项标签（Item label）",
    "c": "NSToolbarItem.label",
    "g": "自定义工具栏时显示的名称，也是无障碍读到的名字。"
   },
   {
    "n": "溢出菜单按钮（Overflow chevron）",
    "c": "NSToolbarItem.visibilityPriority",
    "g": "窗口太窄时把低优先级项收起的 chevron，由 visibilityPriority 决定谁先被收。"
   },
   {
    "n": "标题栏分隔线（Title-bar separator）",
    "c": "NSWindow.titlebarSeparatorStyle",
    "g": "标题栏与内容之间的细线，滚动内容时会自动显现。"
   }
  ],
  "prompt": "用 NSToolbar 做窗口工具栏：每个项有唯一 identifier、label 和图标，重要项给高 visibilityPriority；允许用户自定义并用 NSWindow.ToolbarStyle.unified 与标题栏合并；窗口变窄时让系统自动收进溢出菜单，不要自己压缩间距。",
  "debug": "排查我的工具栏：重点看自定义后设置没有被保存；图标在深色标题栏下不可见；项太多时是否被压成一条细缝而不是收进 chevron；工具栏按钮的 tooltip 与 label 不一致；全屏后工具栏自动隐藏导致用户找不到入口。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSToolbar"
   },
   {
    "k": "AppKit",
    "v": "NSToolbarItem"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.ToolbarStyle.unified"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.titlebarSeparatorStyle"
   },
   {
    "k": "SwiftUI",
    "v": "View.toolbar(content:)"
   }
  ],
  "rel": [
   "macos/traffic-lights",
   "macos/sidebar",
   "macos/segmented-control",
   "macos/inspector",
   "macos/path-bar"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/traffic-lights",
  "platform": "macos",
  "zh": "交通灯按钮",
  "en": "Traffic Lights (Window Controls)",
  "api": "NSWindow.standardWindowButton(_:)",
  "tag": "窗口左上角那颗红黄绿，关窗、最小化、全屏",
  "aka": [
   "窗口控制按钮",
   "红黄绿按钮",
   "close minimize zoom"
  ],
  "def": "交通灯是 macOS 窗口左上角的三个按钮：红色关闭、黄色最小化、绿色缩放。鼠标移到这一组上时，里面的 ✕ − + 符号才会显现。绿色按钮通常是进入全屏，同时也提供系统的窗口排列选项；macOS 仍然把它叫作 zoom 按钮。文档有未保存修改时，红色按钮中间会出现一个圆点。",
  "phrases": [
   "窗口左上角那三个小圆点",
   "红色的关闭按钮",
   "绿色的全屏按钮"
  ],
  "parts": [
   {
    "n": "关闭按钮（Close button）",
    "c": "NSWindow.ButtonType.closeButton",
    "g": "红色，关闭窗口；有未保存内容时应走保存确认流程而不是直接关。"
   },
   {
    "n": "最小化按钮（Minimize）",
    "c": "NSWindow.ButtonType.miniaturizeButton",
    "g": "黄色，把窗口收进程序坞；可以在系统设置里改成双击标题栏最小化。"
   },
   {
    "n": "缩放 / 全屏按钮（Zoom）",
    "c": "NSWindow.ButtonType.zoomButton",
    "g": "绿色，进入全屏或铺满可用空间，长按会展开窗口排列选项。"
   },
   {
    "n": "未保存标记（Dirty-document dot）",
    "c": "NSWindow.isDocumentEdited",
    "g": "文档有改动时关闭按钮里出现的实心点，比星号更隐蔽但更符合 Mac 习惯。"
   }
  ],
  "prompt": "不要自绘窗口控制按钮，用系统标准的 traffic lights；需要改行为时用 NSWindow.standardWindowButton(_:) 拿到按钮再调整，用 toggleFullScreen(_:) 处理全屏；有未保存修改时设 isDocumentEdited = true 让红点出现。",
  "debug": "排查我的交通灯：重点看自定义样式后按钮失去了悬停符号；关闭窗口时未保存内容没有提示；全屏后交通灯位置不对（应该随菜单栏出现）；禁用关闭按钮导致用户完全关不掉窗口；深色模式下红黄绿色偏色。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSWindow.standardWindowButton(_:)"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.ButtonType"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.toggleFullScreen(_:)"
   }
  ],
  "rel": [
   "macos/toolbar",
   "macos/focus-ring",
   "macos/panel",
   "macos/dock"
  ],
  "kind": "window",
  "hot": 84,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/vibrancy",
  "platform": "macos",
  "zh": "毛玻璃材质（鲜艳度）",
  "en": "Visual Effect Material (Vibrancy)",
  "api": "NSVisualEffectView · Material",
  "tag": "侧边栏、菜单、面板背后那种会随壁纸变化的半透明底",
  "aka": [
   "毛玻璃",
   "半透明材质",
   "frosted glass",
   "material"
  ],
  "def": "视觉特效材质提供 macOS 侧边栏、菜单、面板背后那种自适应的半透明背景：NSVisualEffectView 通过 material 和 blendingMode 决定取哪种材质。通透感（vibrancy）是配套的前景处理——让上面的文字和图标在这个材质上保持足够对比度。两者常常一起用：材质负责背景，通透感负责让前景「活」在背景上。",
  "phrases": [
   "侧边栏那种毛玻璃效果",
   "能透出壁纸颜色的面板",
   "菜单背后那块半透明的底"
  ],
  "parts": [
   {
    "n": "材质层（Material）",
    "c": "NSVisualEffectView.Material",
    "g": "NSVisualEffectView.Material，选 sidebar、menu、hudWindow 等，决定了模糊与色调。"
   },
   {
    "n": "鲜艳前景（Vibrant foreground）",
    "c": "NSVisualEffectView.allowsVibrancy",
    "g": "allowsVibrancy = true 后文字会随背景变化自动调整，不适合大段正文。"
   }
  ],
  "prompt": "用 NSVisualEffectView（SwiftUI 的 Material）做半透明背景：侧边栏用 .sidebar 材质、菜单用 .menu、浮层用 .hudWindow 或 .popover；blendingMode 一般选 behindWindow；前景文字开 allowsVibrancy，但正文区域用普通文本以保证可读性。",
  "debug": "排查我的材质：重点看材质上直接放正文导致不同壁纸下都看不清；滚动时材质区域背后的内容是否错位或撕裂；叠加多层材质后变灰发脏；深色与浅色切换时材质没有跟着变；关闭「降低透明度」辅助功能后视觉完全失效。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSVisualEffectView"
   },
   {
    "k": "AppKit",
    "v": "NSVisualEffectView.Material"
   },
   {
    "k": "AppKit",
    "v": "NSVisualEffectView.BlendingMode"
   },
   {
    "k": "SwiftUI",
    "v": "Material"
   }
  ],
  "rel": [
   "macos/sidebar",
   "macos/panel",
   "macos/popover",
   "macos/menu-bar-extra"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/window",
  "platform": "macos",
  "zh": "Mac 窗口",
  "en": "Mac Window",
  "api": "NSWindow · WindowGroup",
  "tag": "可以移动、通常可缩放的应用框架，从标题栏到缩放边",
  "aka": [
   "应用窗口",
   "文档窗口",
   "NSWindow",
   "window frame"
  ],
  "def": "Mac 窗口是可以移动、通常可以缩放的外框，承载一个 App 的界面。窗口顶部的框架会把可拖动的标题栏、标题、工具栏、附件和文档标签合成一体，而红黄绿三个交通灯始终是独立的标准控件。窗口标签属于这个框架，是同一窗口内的多个文档，不是多个独立窗口——这也是为什么它们共享一套框架和工具栏。",
  "phrases": [
   "Mac 上一个个可以拖动的窗口",
   "顶部有标题栏的那个方框",
   "带标签页的文档窗口"
  ],
  "parts": [
   {
    "n": "标题栏（Title bar）",
    "c": "NSWindow.titleVisibility",
    "g": "顶部那条可拖动区域，titleVisibility 控制标题显示与否。"
   },
   {
    "n": "窗口拖动区域（Drag region）",
    "c": "NSWindow.isMovableByWindowBackground",
    "g": "isMovableByWindowBackground，让内容区空白处也能拖动窗口。"
   },
   {
    "n": "窗口标题（Window title）",
    "c": "NSWindow.title",
    "g": "显示当前文档或页面名，未命名时给一个合理的默认名。"
   },
   {
    "n": "统一工具栏（Unified toolbar）",
    "c": "NSWindow.ToolbarStyle.unified",
    "g": "工具栏与标题栏合并成一行，节省纵向空间，是现在的默认。"
   },
   {
    "n": "工具栏项（Toolbar item）",
    "c": "NSToolbarItem",
    "g": "工具栏上的按钮，参与系统间距与溢出规则。"
   },
   {
    "n": "标题栏配件（Title-bar accessory）",
    "c": "NSTitlebarAccessoryViewController",
    "g": "放在标题栏里的额外控件，比如搜索框或分段控件。"
   },
   {
    "n": "标题栏分隔线（Title-bar separator）",
    "c": "NSWindow.titlebarSeparatorStyle",
    "g": "标题栏与内容之间的细线，滚动时自动显现。"
   },
   {
    "n": "窗口标签（Window tabs）",
    "c": "NSWindowTabGroup",
    "g": "同一窗口里的多个文档标签，共享框架和工具栏。"
   },
   {
    "n": "缩放边与角（Resize edge）",
    "c": "NSWindow.StyleMask.resizable",
    "g": "窗口边缘和四角，指针会变成对应的双向箭头。"
   }
  ],
  "prompt": "用 NSWindow（SwiftUI 用 WindowGroup / Window）承载界面：默认使用统一工具栏样式让标题栏和工具栏合并；可以在内容空白处拖动窗口；支持窗口标签时不要给每个文档单独开窗；窗口尺寸与位置要随用户上次使用恢复。",
  "debug": "排查我的窗口：重点看窗口尺寸在重启后被重置；全屏退出后位置和尺寸错乱；多显示器下窗口跑到屏幕外；标题栏和工具栏叠加导致高度翻倍；缩放时最小尺寸没设导致内容被压扁。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSWindow"
   },
   {
    "k": "SwiftUI",
    "v": "WindowGroup"
   },
   {
    "k": "SwiftUI",
    "v": "Window"
   },
   {
    "k": "AppKit",
    "v": "NSWindowController"
   }
  ],
  "rel": [
   "macos/traffic-lights",
   "macos/toolbar",
   "macos/split-view",
   "macos/sidebar",
   "macos/path-bar"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/selftest-waffle",
  "platform": "web",
  "zh": "临时自测条目",
  "en": "Selftest Waffle (temporary)",
  "api": "<button aria-expanded aria-controls>",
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
    "c": "<button aria-expanded>",
    "g": "整行可点的标题，点它切换展开状态；键盘上 Enter 和空格同样有效。"
   },
   {
    "n": "展开指示器（Disclosure indicator）",
    "c": "<div popover>",
    "g": "标题旁边那个小三角或加号，只表示「这里能开」，方向随状态旋转。"
   },
   {
    "n": "展开面板（Disclosure panel）",
    "c": "",
    "g": "被展开的内容区，收起时应该从无障碍树里一并隐藏，而不只是视觉上高度为 0。"
   }
  ],
  "prompt": "用 <details>/<summary> 实现手风琴：点击标题就地展开或收起内容面板，展开时下方内容顺次下移；需要「同时只开一个」时给 details 加上相同的 name 属性；指示三角随展开状态旋转，展开面板保留在 DOM 中以便搜索引擎抓取。",
  "debug": "排查我的手风琴（details/summary 或 Radix Accordion）：重点看收起的面板是否只是 height:0 但仍能被 Tab 和读屏访问；动画是否因为 height:auto 无法过渡而突然跳变；同一组内是否漏了 name/type=\"single\" 导致多个同时展开；点击标题时是否被内部链接抢走事件。现象是：",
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
  "isNew": false,
  "auto": true,
  "addedAt": "2026-12-02T09:00:00Z"
 }
]
);
