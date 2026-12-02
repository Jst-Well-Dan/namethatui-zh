/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "macos/insertion-caret",
  "platform": "macos",
  "zh": "插入点（光标）",
  "en": "Insertion Caret (Insertion Point)",
  "api": "NSTextView.insertionPointColor",
  "tag": "文本框里那条闪烁的竖线，标出下一个字会插在哪",
  "aka": [
   "文本光标",
   "闪烁的竖线",
   "text caret",
   "insertion point"
  ],
  "def": "插入光标是文本里那条闪烁的竖线，表示下一个字符会插在哪里，位置由当前选区决定。它不是鼠标的 I 形指针（那个跟着鼠标走），也不是聊天里那三个跳动的点（那个表示对方正在输入）。要改它的颜色用 insertionPointColor，要把它挪到某处就改 selectedRange。",
  "phrases": [
   "输入框里一闪一闪的竖线",
   "打字时那条细光标",
   "光标停在字中间的位置"
  ],
  "parts": [
   {
    "n": "插入点（Insertion caret）",
    "c": "NSTextView.insertionPointColor",
    "g": "那条竖线，颜色用 NSTextView.insertionPointColor 设置，位置由 selectedRange 决定。"
   }
  ],
  "prompt": "需要自定义文本光标时设置 NSTextView.insertionPointColor（网页用 caret-color），位置通过 selectedRange 控制；不要自己画一条假光标去覆盖原生光标，那会破坏输入法、选中和辅助功能。",
  "debug": "排查我的光标：重点看深色主题下光标是否和背景同色看不见；宽字符（中文）前后的光标是否被画在半个字上；输入法组字时假光标与真光标是否同时出现；滚动后光标是否没跟着文本走；禁用状态是否还显示光标。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSTextView.insertionPointColor"
   },
   {
    "k": "AppKit",
    "v": "NSTextView.selectedRange"
   },
   {
    "k": "AppKit",
    "v": "NSTextView.drawInsertionPoint(in:color:turnedOn:)"
   },
   {
    "k": "CSS",
    "v": "caret-color"
   }
  ],
  "rel": [
   "macos/pointer",
   "web/text-animations",
   "web/otp-input"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/inspector",
  "platform": "macos",
  "zh": "检查器面板",
  "en": "Inspector",
  "api": "NSSplitViewController · View.inspector(isPresented:content:)",
  "tag": "右侧那块显示、编辑当前选中对象属性的面板",
  "aka": [
   "属性面板",
   "右侧检查器",
   "inspector panel",
   "properties panel"
  ],
  "def": "检查器是窗口右侧的一块面板，显示并编辑当前在主内容里选中的那个对象的属性。Keynote、Xcode 都把格式、身份和配置项放进检查器，这样你改细节时文档本身还看得见。macOS 14 起 SwiftUI 有了原生的 .inspector(isPresented:content:)；在 AppKit 里则是放在 NSSplitViewController 的最后一个 split item。",
  "phrases": [
   "Keynote 右边那个格式面板",
   "选中对象后右下角出现的属性栏",
   "Xcode 右边那块设置面板"
  ],
  "parts": [
   {
    "n": "检查器列（Inspector column）",
    "c": "View.inspector(isPresented:content:)",
    "g": "窗口最右侧的一列，随选中对象变化，本身不存储数据。"
   },
   {
    "n": "分组折叠（Section disclosure）",
    "c": "DisclosureGroup",
    "g": "检查器内部按组折叠的标题，用 DisclosureGroup 控制展开。"
   },
   {
    "n": "分栏分隔（Inspector divider）",
    "c": "NSSplitViewItem",
    "g": "检查器与主内容之间可拖动的分隔条，用 NSSplitViewItem 实现。"
   }
  ],
  "prompt": "用 View.inspector(isPresented:content:)（macOS 14+）或 NSSplitViewController 的末位 split item 做检查器：面板宽度可调并记住，随选中对象更新内容，无选中时显示「未选择任何项目」的占位；不要把它做成浮层盖住文档。",
  "debug": "排查我的检查器：重点看选中的对象变了面板没更新；面板宽度在窗口缩放后被重置；无选中时显示的是上一个对象的残留值；检查器超出窗口宽度导致主内容被压扁；多个窗口共享同一份检查器状态导致串台。现象是：",
  "code": [
   {
    "k": "SwiftUI",
    "v": "View.inspector(isPresented:content:)"
   },
   {
    "k": "SwiftUI",
    "v": "View.inspectorColumnWidth(min:ideal:max:)"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewController"
   },
   {
    "k": "AppKit",
    "v": "NSSplitViewItem"
   }
  ],
  "rel": [
   "macos/sidebar",
   "macos/toolbar",
   "macos/vibrancy",
   "macos/disclosure-triangle"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/level-indicator",
  "platform": "macos",
  "zh": "级别指示器",
  "en": "Level Indicator",
  "api": "NSLevelIndicator · Gauge",
  "tag": "显示某个值在量程里的位置：容量条、星级或相关度",
  "aka": [
   "容量条",
   "星级评分",
   "信号强度",
   "level meter"
  ],
  "def": "级别指示器显示的是「一个值落在已知量程的哪个位置」，而不是某个任务的进度。原生样式覆盖三种：连续或分段的容量条、用符号表示的评分（比如星级）、以及紧凑的相关度条。容量条在越过警告值和危险值时还能自动变色，这就是它比普通进度条多做的那件事。",
  "phrases": [
   "磁盘容量那条横条",
   "五颗星的评分控件",
   "搜索结果的匹配程度条"
  ],
  "parts": [
   {
    "n": "已填充量（Filled level）",
    "c": "NSLevelIndicator.doubleValue",
    "g": "当前值决定的填充长度，由 doubleValue 控制。"
   },
   {
    "n": "警告阈值（Warning threshold）",
    "c": "NSLevelIndicator.warningValue",
    "g": "越过这个值时容量条变黄，比如磁盘剩余 20%。"
   },
   {
    "n": "危险阈值（Critical threshold）",
    "c": "NSLevelIndicator.criticalValue",
    "g": "再越过去变红，用来提示「马上就不行了」。"
   },
   {
    "n": "评分符号（Rating symbol）",
    "c": "NSLevelIndicator.Style.rating",
    "g": "星级样式的每一颗星，要同时支持半星与键盘增减。"
   }
  ],
  "prompt": "用 NSLevelIndicator（或 SwiftUI Gauge）展示量程内的值：容量条设 minValue/maxValue 与 warningValue/criticalValue，超过阈值自动变色并配图标；星级评分提供 aria 可读值（如「4 星，共 5 星」）；不要用级别指示器表示任务的完成进度。",
  "debug": "排查我的级别指示器：重点看只靠颜色表达警告级别；分段样式的段数变化后填充位置错乱；值超出量程时是否画到框外；星级评分在键盘下无法调整；深色主题里临界色的对比度不足。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSLevelIndicator"
   },
   {
    "k": "AppKit",
    "v": "NSLevelIndicator.Style"
   },
   {
    "k": "SwiftUI",
    "v": "Gauge"
   }
  ],
  "rel": [
   "macos/segmented-control",
   "macos/focus-ring",
   "web/badge-chip-pill",
   "web/pie-donut-chart"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/menu-bar",
  "platform": "macos",
  "zh": "菜单栏",
  "en": "Menu Bar",
  "api": "NSApp.mainMenu · MenuBarExtra",
  "tag": "Mac 屏幕顶端那条半透明横带，每个部件都有名字",
  "aka": [
   "顶部菜单条",
   "系统菜单栏",
   "menubar",
   "top bar"
  ],
  "def": "菜单栏是 Mac 屏幕顶部那条半透明横带。左侧先是系统拥有的苹果菜单，然后是当前最前面那个 App 的主菜单；右侧是菜单栏附加项，接着是系统状态项和时钟。整条栏的每个部件都有自己的名字：主菜单、状态项、模板图标、高亮态、菜单、选中高亮、分隔项和快捷键提示。",
  "phrases": [
   "Mac 最上面那条黑色或透明的条",
   "左上角苹果菜单那一排",
   "文件编辑显示窗口那一行"
  ],
  "parts": [
   {
    "n": "App 主菜单（Main menu）",
    "c": "NSApp.mainMenu",
    "g": "NSApp.mainMenu，包含 App 菜单与文件、编辑、显示、窗口、帮助等子菜单。"
   },
   {
    "n": "菜单栏附加项（Status item）",
    "c": "NSStatusItem",
    "g": "右侧自绘的小图标，用 NSStatusItem 创建，点击可以弹出菜单或 popover。"
   },
   {
    "n": "模板图标（Template icon）",
    "c": "NSImage.isTemplate",
    "g": "设 isTemplate = true，系统会自动让它适配浅色/深色菜单栏与高亮状态。"
   },
   {
    "n": "高亮态（Highlighted state）",
    "c": "NSStatusBarButton.isHighlighted",
    "g": "点击状态项时背后那块浅色圆角底，只要弹层开着就保持。"
   },
   {
    "n": "菜单（Menu）",
    "c": "NSMenu",
    "g": "NSMenu，一个菜单项列表，挂在状态项或视图上。"
   },
   {
    "n": "选中高亮（Menu item highlight）",
    "c": "NSMenuItem",
    "g": "指针经过或键盘选中的那一项，蓝色或深色底。"
   },
   {
    "n": "分隔项（Separator item）",
    "c": "NSMenuItem.separator()",
    "g": "NSMenuItem.separator()，用来给动作分组。"
   },
   {
    "n": "快捷键提示（Key equivalent）",
    "c": "NSMenuItem.keyEquivalent",
    "g": "菜单项右侧显示的 ⌘ 组合，同时也是真正绑定的快捷键。"
   }
  ],
  "prompt": "构建 macOS 菜单栏：NSApp.mainMenu 里放 App 菜单和标准菜单，状态项用 NSStatusBar.system.statusItem 创建，图标设 isTemplate = true 以适配深浅色；点击状态项时让 NSStatusBarButton.isHighlighted 保持高亮直到弹层关闭。",
  "debug": "排查我的菜单栏：重点看模板图标在深色菜单栏里是否变黑看不见；状态项点击后高亮没有保持；菜单项标题大小写不符合 macOS 规范；退出前没有清理 NSStatusItem 导致图标残留；多个显示器上菜单栏只出现在一个屏幕。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSApp.mainMenu"
   },
   {
    "k": "AppKit",
    "v": "NSStatusBar.system"
   },
   {
    "k": "SwiftUI",
    "v": "MenuBarExtra"
   }
  ],
  "rel": [
   "macos/menu-bar-extra",
   "macos/context-menu",
   "macos/vibrancy",
   "web/header-navbar",
   "macos/dock"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/menu-bar-extra",
  "platform": "macos",
  "zh": "菜单栏附加项（状态项）",
  "en": "Menu Bar Extra (Status Item)",
  "api": "NSStatusItem · MenuBarExtra",
  "tag": "菜单栏右侧那个小图标，Wi-Fi、电池和第三方 App 都住这",
  "aka": [
   "状态栏图标",
   "菜单栏小图标",
   "status item",
   "menu bar app"
  ],
  "def": "菜单栏附加项是待在菜单栏右侧（时钟旁边）的小图标，Wi-Fi、电池和一堆第三方 App 都在这里。AppKit 里它是 NSStatusItem，SwiftUI 里整个概念叫 MenuBarExtra。点开时按钮进入高亮态——一块浅色圆角底，它的菜单或 popover 开着期间一直保持，这就是「点开了」的视觉信号。",
  "phrases": [
   "菜单栏右边那些小图标",
   "点一下弹出小面板的图标",
   "电池旁边那个第三方图标"
  ],
  "parts": [
   {
    "n": "模板图标（Template icon）",
    "c": "NSImage.isTemplate",
    "g": "单色图标，设 isTemplate = true，由系统根据菜单栏明暗自动反色。"
   },
   {
    "n": "高亮态（Highlighted state）",
    "c": "NSStatusBarButton.isHighlighted",
    "g": "NSStatusBarButton.isHighlighted，弹层打开期间保持，关掉才灭。"
   },
   {
    "n": "挂载的菜单或浮层（Attached menu / popover）",
    "c": "NSStatusItem.menu",
    "g": "点击图标后展开的内容：NSMenu 或 NSPopover，二选一。"
   }
  ],
  "prompt": "做菜单栏 App：用 NSStatusBar.system.statusItem(withLength:) 创建状态项，图标设 isTemplate = true；点击后挂 NSMenu 或用 NSPopover；弹层开着时保持 isHighlighted，关闭后清除；在系统设置里被用户隐藏或移除时要能优雅降级。",
  "debug": "排查我的菜单栏附加项：重点看图标是否不是模板导致深色模式下消失；点击后 popover 是否没有箭头或定位到屏幕外；多个实例启动后菜单栏出现两个图标；退出 App 后图标是否残留；在窄屏（带刘海）上是否被挤掉。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSStatusItem"
   },
   {
    "k": "SwiftUI",
    "v": "MenuBarExtra"
   },
   {
    "k": "AppKit",
    "v": "NSStatusBar.system.statusItem(withLength:)"
   },
   {
    "k": "AppKit",
    "v": "NSStatusBarButton.isHighlighted"
   }
  ],
  "rel": [
   "macos/popover",
   "macos/context-menu",
   "macos/vibrancy",
   "macos/dock"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/outline-view",
  "platform": "macos",
  "zh": "大纲视图",
  "en": "Outline View",
  "api": "NSOutlineView · OutlineGroup",
  "tag": "带缩进和展开三角的树形列表，行里还能有子行",
  "aka": [
   "树形列表",
   "层级列表",
   "tree view",
   "hierarchical list"
  ],
  "def": "大纲视图是把数据排成树的列表：行可以有子行，缩进表示层级深度，展开三角控制分支的展开与收起。它和普通列表的关键差别就是「可嵌套」。源列表（source list）是一种侧边栏的外观和导航规范，可以用大纲视图实现，但两者不是同义词——大纲视图是控件，源列表是用法。",
  "phrases": [
   "访达里能一层层展开的列表",
   "左边缩进排列的树形目录",
   "带小三角的层级清单"
  ],
  "parts": [
   {
    "n": "展开三角（Disclosure triangle）",
    "c": "NSOutlineView",
    "g": "行首的三角，由 NSOutlineView 提供，控制这一行子项的显示。"
   },
   {
    "n": "缩进层级（Indentation level）",
    "c": "NSOutlineView.level(forItem:)",
    "g": "每一级缩进固定宽度，用 level(forItem:) 控制，深层级要防止挤到不可读。"
   },
   {
    "n": "行选中高亮（Row selection）",
    "c": "NSTableRowView.isSelected",
    "g": "选中行的底色，多选时还要区分焦点窗口与非焦点窗口的样式。"
   }
  ],
  "prompt": "用 NSOutlineView 做层级列表：实现数据源返回子节点，行首由系统提供展开三角，缩进按 level(forItem:) 计算；保留展开状态与选中状态，并在数据刷新后恢复；叶子节点不显示三角。",
  "debug": "排查我的大纲视图：重点看刷新数据后展开状态是否被重置；缩进过深时文字是否被挤出可视区；选中父行与子行时高亮是否同时出现；拖拽重排后层级关系是否丢失；行高不一致时三角是否没和文字对齐。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSOutlineView"
   },
   {
    "k": "SwiftUI",
    "v": "OutlineGroup"
   },
   {
    "k": "SwiftUI",
    "v": "List"
   }
  ],
  "rel": [
   "macos/disclosure-triangle",
   "macos/sidebar",
   "macos/column-view",
   "macos/scroll-view",
   "web/data-table"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/panel",
  "platform": "macos",
  "zh": "浮动面板",
  "en": "Panel (Floating Window / HUD)",
  "api": "NSPanel",
  "tag": "辅助窗口：浮在文档上方，用来放工具、控件或临时信息",
  "aka": [
   "工具面板",
   "浮动窗",
   "HUD 窗口",
   "utility panel"
  ],
  "def": "面板是辅助窗口，用来放工具、控件或临时信息，而不是承载主要文档内容。它可以浮在普通窗口之上、随 App 失去激活而隐藏，也可以使用 HUD 外观。非激活面板（nonactivating panel）还能在不把整个 App 提到前台的情况下接受交互——取色器、录制工具栏就靠这个。",
  "phrases": [
   "浮在文档上面的那个小工具栏",
   "取色时出现的那块面板",
   "可以一直钉在最前面的辅助窗"
  ],
  "parts": [
   {
    "n": "浮动层级（Floating level）",
    "c": "NSWindow.Level.floating",
    "g": "NSWindow.Level.floating，让面板压过普通文档窗口，但不会盖住系统弹窗。"
   },
   {
    "n": "HUD 外观（HUD chrome）",
    "c": "NSWindow.StyleMask.hudWindow",
    "g": "深色半透明的 HUD 样式，适合临时浮层，正式内容别用。"
   }
  ],
  "prompt": "用 NSPanel 做辅助面板：需要浮在文档上方就设 level = .floating，app 失活即隐藏用 hidesOnDeactivate；需要在别的 App 前台时也能操作（如取色、录屏）用 .nonactivatingPanel；面板不要承载主文档内容。",
  "debug": "排查我的面板：重点看面板是否跟着主窗口一起最小化；切到别的 App 后面板是否还浮在最上面挡住别人；nonactivating panel 里的输入框是否拿不到焦点；HUD 外观在浅色主题下文字对比度是否不足；面板位置没有被记住。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSPanel"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.StyleMask.nonactivatingPanel"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.StyleMask.hudWindow"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.Level.floating"
   },
   {
    "k": "AppKit",
    "v": "NSPanel.becomesKeyOnlyIfNeeded"
   }
  ],
  "rel": [
   "macos/sheet",
   "macos/popover",
   "macos/vibrancy",
   "web/command-palette"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/path-bar",
  "platform": "macos",
  "zh": "路径栏 / 状态栏",
  "en": "Path Bar vs. Status Bar",
  "api": "NSPathControl · .safeAreaInset(edge: .bottom)",
  "tag": "窗口底部那行文件夹轨迹，与只显示信息的灰字",
  "aka": [
   "访达路径栏",
   "窗口底部状态条",
   "path control",
   "Finder status bar"
  ],
  "def": "访达里这两个都在「显示」菜单里默认关闭。路径栏显示从磁盘往下到你所在位置的文件夹轨迹，双击任意一级可以直接跳过去；状态栏只报信息，比如「4 项，248.4 GB 可用」。苹果的规范是把路径控件放在窗口主体底部、状态栏之外。网页里那种轨迹叫面包屑，是另一个东西。",
  "phrases": [
   "访达最底下那行文件夹路径",
   "窗口底部显示还有多少空间的灰字",
   "双击能跳转的文件夹轨迹"
  ],
  "parts": [
   {
    "n": "路径栏（Path bar）",
    "c": "NSPathControl",
    "g": "NSPathControl，显示从磁盘到当前目录的每一级，可双击跳转。"
   },
   {
    "n": "路径项（Path item）",
    "c": "NSPathControlItem",
    "g": "路径栏里的每一级，带图标和名称，可以拖拽。"
   },
   {
    "n": "状态栏（Status bar）",
    "c": "NSWindow.setContentBorderThickness(_:for:)",
    "g": "只显示信息的那一行，用 setContentBorderThickness(_:for:) 给它留出位置。"
   }
  ],
  "prompt": "窗口底部需要层级轨迹时用 NSPathControl（style = .standard），双击某一级跳转到该目录；如果只是显示「共 N 项」这类信息，用状态栏并给它预留窗口底部的高度；不要把只读的状态栏做成可点击的路径。",
  "debug": "排查我的路径栏：重点看窗口底部是否没留高度导致路径被内容压住；路径过长时是否没有省略中间的层级；双击跳转后当前窗口的选中项是否同步；状态栏文字在深色模式下对比度不足；全屏时这两条是否被自动隐藏却没恢复。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSPathControl"
   },
   {
    "k": "AppKit",
    "v": "NSWindow.setContentBorderThickness(_:for:)"
   },
   {
    "k": "AppKit",
    "v": "NSPathControl.Style.standard"
   },
   {
    "k": "AppKit",
    "v": "NSPathControlItem"
   },
   {
    "k": "SwiftUI",
    "v": ".safeAreaInset(edge: .bottom)"
   }
  ],
  "rel": [
   "web/breadcrumbs",
   "macos/window",
   "macos/column-view",
   "macos/toolbar"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/pointer",
  "platform": "macos",
  "zh": "鼠标指针",
  "en": "Pointer (Cursor)",
  "api": "NSCursor · View.pointerStyle(_:)",
  "tag": "鼠标指针的每一种形状都有自己的名字",
  "aka": [
   "光标形状",
   "鼠标样式",
   "cursor",
   "mouse pointer"
  ],
  "def": "Mac 的指针每种形状都有名字：箭头、I 形文本光标、十字、抓手、缩放、不允许……AppKit 通过 NSCursor 设置，视图用 cursor rect 声明自己负责的区域。指针卡在错误的形状上时，九成是某个过期的 cursor rect 没被清掉。另外那个彩虹转圈不是 NSCursor——那是系统在告诉你这个 App 不响应了。",
  "phrases": [
   "文本上的 I 形指针",
   "鼠标变成小手可以点的样子",
   "跨窗口边界时变成调整大小的箭头"
  ],
  "parts": [
   {
    "n": "箭头指针（Arrow）",
    "c": "",
    "g": "默认指针，用 NSCursor.arrow，指向可点击但未指定的区域。"
   },
   {
    "n": "I 形光标（I-beam）",
    "c": "",
    "g": "文本上方的插入指针，用 NSCursor.iBeam，提示这里可以选中文字。"
   },
   {
    "n": "抓手（Open hand）",
    "c": "",
    "g": "可拖动区域的指针，按下时变成合拢的手（closedHand）。"
   },
   {
    "n": "缩放手柄指针（Resize）",
    "c": "",
    "g": "窗口边缘或分隔条上的双向箭头，方向要和可拖动方向一致。"
   }
  ],
  "prompt": "用 NSCursor 设置指针形状，视图通过 addCursorRect(_:cursor:) 声明自己区域内的指针样式，并在布局变化时更新；需要 I 形用 NSCursor.iBeam；不要给「正在等待」使用系统转圈以外的自绘动画。",
  "debug": "排查我的指针：重点看鼠标离开视图后是否还是抓手形状（cursor rect 没更新）；放大/缩小指针设置下坐标是否偏移；拖动过程中指针是否闪回箭头；自定义指针图片的 hotspot 是否设错；暗色背景下指针是否不容易看见。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSCursor"
   },
   {
    "k": "AppKit",
    "v": "NSCursor.iBeam"
   },
   {
    "k": "AppKit",
    "v": "NSView.addCursorRect(_:cursor:)"
   },
   {
    "k": "SwiftUI",
    "v": "View.pointerStyle(_:)"
   },
   {
    "k": "CSS",
    "v": "cursor: text"
   }
  ],
  "rel": [
   "macos/insertion-caret",
   "macos/search-field",
   "macos/context-menu",
   "macos/split-view",
   "macos/focus-ring"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/popover",
  "platform": "macos",
  "zh": "弹出式窗口（Popover）",
  "en": "Popover",
  "api": "NSPopover · View.popover(isPresented:attachmentAnchor:arrowEdge:content:)",
  "tag": "带一个小箭头指回控件的气泡浮层",
  "aka": [
   "锚定浮层",
   "带箭头的气泡",
   "NSPopover",
   "callout"
  ],
  "def": "弹出式窗口（Popover）是一块带箭头的浮动内容，用来放与某个特定视图相关的控件或信息。它的小箭头指回打开它的那个控件，AppKit 会自动挑一个能让气泡完整显示在屏幕内的方向。它的行为可以配置：点别处就关闭，或者保持打开直到显式关掉。",
  "phrases": [
   "点按钮后带箭头冒出来的气泡",
   "指向某个图标的小面板",
   "菜单栏图标点开的那块浮层"
  ],
  "parts": [
   {
    "n": "锚点箭头（Anchor arrow）",
    "c": "NSPopover.show(relativeTo:of:preferredEdge:)",
    "g": "指向触发控件的小三角，方向由 preferredEdge 决定。"
   },
   {
    "n": "定位区域（Positioning rect）",
    "c": "NSPopover.show(relativeTo:of:preferredEdge:)",
    "g": "气泡箭头对准的那块区域，通常是按钮的 bounds，决定气泡贴在哪。"
   }
  ],
  "prompt": "用 NSPopover 做气泡：show(relativeTo:of:preferredEdge:) 指定锚点矩形与优先方向，系统会自动翻转以保持在屏幕内；行为选 .transient（点外部关闭）或 .semiTransient；气泡内的控件要能通过键盘访问。",
  "debug": "排查我的气泡浮层：重点看箭头是否指错了控件（positioning rect 传错）；靠近屏幕边缘时是否溢出而不是翻转；transient 模式下点击气泡内部是否被当成外部点击关掉；切换窗口后气泡是否还挂在旧窗口上；气泡里的输入框是否拿不到焦点。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSPopover"
   },
   {
    "k": "AppKit",
    "v": "NSPopover.show(relativeTo:of:preferredEdge:)"
   },
   {
    "k": "SwiftUI",
    "v": "View.popover(isPresented:attachmentAnchor:arrowEdge:content:)"
   },
   {
    "k": "AppKit",
    "v": "NSPopover.Behavior"
   }
  ],
  "rel": [
   "macos/menu-bar-extra",
   "macos/context-menu",
   "macos/vibrancy",
   "web/popover-dropdown-tooltip"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/popup-pulldown-combo",
  "platform": "macos",
  "zh": "弹出按钮 / 下拉按钮 / 组合框",
  "en": "Pop-Up Button vs. Pull-Down Button vs. Combo Box",
  "api": "NSPopUpButton · Picker",
  "tag": "三个长得像的 macOS 控件：选值、执行命令、可输入的选择",
  "aka": [
   "值选择按钮",
   "下拉菜单按钮",
   "pop-up button",
   "combo box"
  ],
  "def": "三者的区别在「收起来的时候显示什么」。弹出按钮（pop-up button）代表一个选择：收起时标签显示当前选中的值，点开是可选值列表。下拉按钮（pull-down button）用 NSPopUpButton 设 pullsDown = true，标签是固定的动作名，点开是一组命令，不表示持久选择。组合框（combo box）则多一个可编辑的输入框，用户可以输入列表里没有的值。",
  "phrases": [
   "显示当前选项的下拉按钮",
   "标签是「操作」的那种菜单按钮",
   "可以自己输入内容的下拉框"
  ],
  "parts": [
   {
    "n": "当前值标签（Current-value label）",
    "c": "NSPopUpButton.titleOfSelectedItem",
    "g": "收起时显示已选值的文字，用 titleOfSelectedItem，pop-up 的核心特征。"
   },
   {
    "n": "下拉指示（Pull-down indicator）",
    "c": "NSPopUpButton.pullsDown",
    "g": "pullsDown = true 时的样式，标签固定、点开只有命令。"
   },
   {
    "n": "可编辑输入区（Editable field）",
    "c": "NSComboBox",
    "g": "组合框多出来的输入区，允许输入列表之外的值。"
   },
   {
    "n": "选中项勾号（Selected checkmark）",
    "c": "NSMenuItem.state",
    "g": "菜单里当前值旁边的勾，state = .on。"
   }
  ],
  "prompt": "按语义选控件：需要显示当前选择用 NSPopUpButton（SwiftUI Picker）；只是执行一组命令用 pullsDown = true 的下拉按钮；允许输入自定义值才用 NSComboBox。三者都要能在关闭菜单后保持正确的选中状态。",
  "debug": "排查我的弹出按钮：重点看菜单重新打开后勾号是否还在旧项上；pullsDown 的按钮初始第一项是否被系统当作标题消费掉；组合框输入自定义值后没有触发校验；按钮宽度随最长选项变化导致布局跳动；键盘上下键无法选择。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSPopUpButton"
   },
   {
    "k": "AppKit",
    "v": "NSComboBox"
   },
   {
    "k": "AppKit",
    "v": "NSPopUpButton.pullsDown"
   },
   {
    "k": "SwiftUI",
    "v": "Picker"
   }
  ],
  "rel": [
   "macos/context-menu",
   "web/combobox",
   "macos/segmented-control",
   "web/popover-dropdown-tooltip",
   "macos/rule-editor"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/rule-editor",
  "platform": "macos",
  "zh": "规则编辑器",
  "en": "Rule Editor (Predicate Editor)",
  "api": "NSPredicateEditor · NSViewRepresentable",
  "tag": "一排排「条件 + 比较 + 值」加加减减搭出来的筛选规则",
  "aka": [
   "条件构建器",
   "智能文件夹规则",
   "predicate editor",
   "query builder"
  ],
  "def": "规则编辑器是一行行条件拼出来的筛选器：每行三段——检查什么、怎么比较、和什么值比。右边的 − 删除这一行，+ 在下面新增一行。复合行（「符合以下全部条件」）把缩进在它下面的行归成一组，还能继续嵌套。访达的搜索和智能文件夹、邮件智能邮箱、音乐智能播放列表用的都是它。",
  "phrases": [
   "智能文件夹里那排筛选条件",
   "可以加号减号添加条件的规则框",
   "「符合以下全部条件」的嵌套筛选"
  ],
  "parts": [
   {
    "n": "组合行（Compound row）",
    "c": "NSRuleEditor.RowType.compound",
    "g": "「符合以下全部 / 任一条件」那一行，决定缩进子行是 AND 还是 OR。"
   },
   {
    "n": "增删按钮（− +）",
    "c": "NSRuleEditor.addRow(_:)",
    "g": "右侧的加减号，删除当前行 / 在下方新增一行，命中区域要够大。"
   },
   {
    "n": "条件行（Criteria row）",
    "c": "NSPredicateEditorRowTemplate",
    "g": "三段式：属性、比较方式、值，每一段的候选项由行模板提供。"
   },
   {
    "n": "嵌套子行（Nested rows）",
    "c": "NSRuleEditor.NestingMode.compound",
    "g": "缩进在复合行下的条件，用 nestingMode = .compound 实现多级分组。"
   }
  ],
  "prompt": "用 NSPredicateEditor 配 NSPredicateEditorRowTemplate 做规则编辑器：每行是「属性 + 比较符 + 值」，支持 + / − 增删行和「全部 / 任一」的复合嵌套；把结果表达成 NSPredicate 而不是自己解析字符串；删除最后一行时要保留一个空行。",
  "debug": "排查我的规则编辑器：重点看嵌套层级里的 AND/OR 是否和读起来的意思一致（括号优先级）；删到最后一行时界面变成空白；日期条件在跨时区时结果偏一天；条件为空时是否直接返回全部数据；改完条件后结果没有重新计算。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSPredicateEditor"
   },
   {
    "k": "AppKit",
    "v": "NSRuleEditor"
   },
   {
    "k": "AppKit",
    "v": "NSPredicateEditorRowTemplate"
   },
   {
    "k": "AppKit",
    "v": "NSRuleEditor.NestingMode.compound"
   },
   {
    "k": "SwiftUI",
    "v": "NSViewRepresentable"
   },
   {
    "k": "react-querybuilder",
    "v": "<QueryBuilder>"
   }
  ],
  "rel": [
   "macos/popup-pulldown-combo",
   "macos/sheet",
   "macos/search-field",
   "web/data-table"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/save-panel",
  "platform": "macos",
  "zh": "存储面板",
  "en": "Save Panel",
  "api": "NSSavePanel · View.fileExporter(isPresented:document:contentType:defaultFilename:onCompletion:)",
  "tag": "选择文件名、位置和格式的系统保存对话框",
  "aka": [
   "保存对话框",
   "另存为面板",
   "NSSavePanel",
   "save dialog"
  ],
  "def": "存储面板是系统提供的保存对话框：选文件名、选位置，有时还要选格式。它的紧凑形态可以展开成一个像访达的浏览器，带侧边栏和目录内容。用 NSSavePanel 就能免费获得原生行为、非法字符校验、沙盒集成和 sheet 形式的呈现，不要自己画一个文件浏览器。",
  "phrases": [
   "按保存后弹出来的那个对话框",
   "让你填文件名和位置的窗口",
   "可以选格式的另存为面板"
  ],
  "parts": [
   {
    "n": "文件名输入框（Name field）",
    "c": "NSSavePanel.nameFieldStringValue",
    "g": "nameFieldStringValue，预填一个合理的默认名，不要留空。"
   },
   {
    "n": "展开 / 收起按钮（Disclosure expansion）",
    "c": "NSSavePanel.isExpanded",
    "g": "把紧凑面板展开成完整浏览器的按钮，isExpanded 控制状态。"
   },
   {
    "n": "格式选择（Format pop-up）",
    "c": "NSSavePanel.allowedContentTypes",
    "g": "allowedContentTypes 决定可选格式，切换格式时文件名后缀要跟着变。"
   }
  ],
  "prompt": "保存文件用 NSSavePanel（SwiftUI 用 fileExporter）：设 allowedContentTypes 限制格式，nameFieldStringValue 预填默认文件名，beginSheetModal(for:) 以 sheet 形式呈现；用户确认后再做实际写入，取消时不要创建空文件。",
  "debug": "排查我的存储面板：重点看切换格式后文件后缀没跟着改；默认文件名非法（带冒号或斜杠）；沙盒下选中的目录没有写权限；面板以 sheet 呈现后键盘回车无效；覆盖已有文件时没有确认提示。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSSavePanel"
   },
   {
    "k": "SwiftUI",
    "v": "View.fileExporter(isPresented:document:contentType:defaultFilename:onCompletion:)"
   },
   {
    "k": "AppKit",
    "v": "NSSavePanel.beginSheetModal(for:completionHandler:)"
   }
  ],
  "rel": [
   "macos/sheet",
   "macos/sidebar",
   "macos/disclosure-triangle",
   "macos/popup-pulldown-combo"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/scroll-view",
  "platform": "macos",
  "zh": "滚动视图",
  "en": "Scroll View (Scroller)",
  "api": "NSScrollView · ScrollView",
  "tag": "窗口里可以上下滚动的那块区域，滚动条叫 scroller",
  "aka": [
   "滚动容器",
   "滚动条",
   "NSScrollView",
   "scroller"
  ],
  "def": "滚动视图是一个视口，它背后的内容比可见区域大。AppKit 把边缘那根滚动条叫 scroller：可拖动的滑块叫 knob，滑块背后的轨道叫 knob slot。现代 Mac 用的是悬浮式滚动条，浮在内容上方、不用时淡出；老式滚动条则永久占据布局宽度。滚动条突然一直显示或者一直不显示，通常是系统设置或滚动视图的样式选错了。",
  "phrases": [
   "能上下滚动的那一片内容区",
   "右边那根细滚动条",
   "滚动时出现、停下就淡出的条"
  ],
  "parts": [
   {
    "n": "滚动条（Scroller）",
    "c": "NSScroller",
    "g": "NSScroller，现代系统下是悬浮的，宽度很窄。"
   },
   {
    "n": "滑块（Knob）",
    "c": "NSScroller.knobProportion",
    "g": "可拖动的那个小块，knobProportion 决定它占轨道的比例，也就是内容比例。"
   },
   {
    "n": "滑块槽（Knob slot）",
    "c": "NSScroller.drawKnobSlot(in:highlight:)",
    "g": "滑块背后的槽，点击轨道可以翻页。"
   },
   {
    "n": "悬浮式与老式（Overlay vs. legacy）",
    "c": "NSScroller.Style",
    "g": "悬浮式不占布局，老式永久占宽，由 NSScroller.Style 和系统设置决定。"
   }
  ],
  "prompt": "用 NSScrollView 包住超出视口的内容，让系统绘制 scroller，不要自绘滚动条；需要吸顶表头时把表头固定在 clip view 之上；滚动位置在内容刷新后要尽量保持，不要跳回顶部。",
  "debug": "排查我的滚动视图：重点看内容宽度变化后是否出现横向滚动条（通常少了宽度约束）；滚动条在触控板与鼠标下的行为不同导致布局跳动；程序内滚动后 scroller 是否没有淡出；嵌套滚动导致内外层抢手势；刷新数据后滚动位置丢失。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSScrollView"
   },
   {
    "k": "AppKit",
    "v": "NSScroller"
   },
   {
    "k": "SwiftUI",
    "v": "ScrollView"
   },
   {
    "k": "AppKit",
    "v": "NSClipView"
   }
  ],
  "rel": [
   "macos/sidebar",
   "macos/outline-view",
   "macos/column-view",
   "web/scroll-edge-fade"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "macos/search-field",
  "platform": "macos",
  "zh": "搜索框",
  "en": "Search Field",
  "api": "NSSearchField · View.searchable(text:placement:prompt:)",
  "tag": "带放大镜、清除按钮和最近搜索的 Mac 搜索输入框",
  "aka": [
   "搜索栏",
   "放大镜输入框",
   "NSSearchField",
   "search box"
  ],
  "def": "搜索框是专门用来过滤或查找内容的输入框。macOS 上它通常自带三件套：左边的放大镜按钮、内容非空时出现的清除按钮，以及可选的最近搜索菜单。SwiftUI 的 searchable 会把它按场景放到工具栏或侧边栏里，而不是让你自己摆位置。",
  "phrases": [
   "右上角那个带放大镜的框",
   "有清除按钮的搜索输入框",
   "点进去能看到最近搜过什么的框"
  ],
  "parts": [
   {
    "n": "搜索按钮（Search button）",
    "c": "NSSearchFieldCell.searchButtonCell",
    "g": "左侧的放大镜，点击执行搜索，也让用户一眼认出这是搜索框。"
   },
   {
    "n": "清除按钮（Cancel button）",
    "c": "NSSearchFieldCell.cancelButtonCell",
    "g": "内容非空时出现在右侧的 ✕，点击清空并保持焦点。"
   },
   {
    "n": "最近搜索菜单（Recents menu）",
    "c": "NSSearchFieldCell.searchMenuTemplate",
    "g": "放大镜里藏的历史搜索，选择后直接填入并搜索。"
   }
  ],
  "prompt": "用 NSSearchField（SwiftUI 用 .searchable）做搜索：保留放大镜与清除按钮，非空时才显示清除；输入时做防抖（约 250ms）再过滤，Esc 清空并保持焦点；提供最近搜索菜单但允许用户清空历史。",
  "debug": "排查我的搜索框：重点看每次按键都发请求导致闪烁；清空后焦点是否丢失需要重新点击；中文输入法组字期间是否提前触发搜索；搜索无结果时没有空状态；Esc 关闭的是整个窗口而不是清空输入。现象是：",
  "code": [
   {
    "k": "AppKit",
    "v": "NSSearchField"
   },
   {
    "k": "SwiftUI",
    "v": "View.searchable(text:placement:prompt:)"
   },
   {
    "k": "AppKit",
    "v": "NSSearchFieldCell"
   }
  ],
  "rel": [
   "macos/toolbar",
   "macos/combo-button",
   "macos/popup-pulldown-combo",
   "macos/rule-editor"
  ],
  "kind": "window",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 }
]
);
