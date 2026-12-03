/* 自动生成：修改 content/*.json 后运行 python build.py */
window.NTUI_TERMS = (window.NTUI_TERMS || []).concat(
[
 {
  "slug": "web/scroll-edge-fade",
  "platform": "web",
  "zh": "滚动边缘渐隐",
  "en": "Scroll-Edge Fade (Scroll Shadow)",
  "api": "mask-image: linear-gradient(…)",
  "tag": "列表上下边缘那层渐隐，提示还有内容被藏住了",
  "aka": [
   "滚动渐隐",
   "边缘淡化",
   "scroll fade",
   "scroll shadow"
  ],
  "def": "滚动渐隐是列表边缘的一层柔和过渡，意思是「这边还有内容，只是被挡住了」。关键点是它必须跟着状态走：滚到顶时上边缘的渐隐要消失，滚到底时下边缘消失，否则它会一直暗示还有内容却永远滚不出来。iOS 26 和 macOS 26 的列表在工具栏下方会用这种柔化，SwiftUI 叫 scroll edge effect。它和跑马灯两端的渐隐不同——那个是自己会动的。",
  "phrases": [
   "列表上面淡出的那层白雾",
   "提示下面还有内容的渐隐",
   "滚动容器两端那种模糊边"
  ],
  "parts": [
   {
    "n": "边缘渐隐（Mask fade）",
    "c": "mask-image: linear-gradient(…)",
    "g": "用 mask-image: linear-gradient(transparent, #000 12%, …) 做遮罩，纯视觉不影响点击。"
   },
   {
    "n": "滚动阴影（Scroll shadow）",
    "c": "background-attachment: local, scroll",
    "g": "老派做法：用 background-attachment: local, scroll 叠加的局部阴影层。"
   }
  ],
  "prompt": "给滚动容器加边缘渐隐：用 mask-image: linear-gradient 在上下各留 16–24px 的透明过渡；根据是否滚动到顶部/底部动态增减上下的渐隐；不要给不滚动的内容加渐隐，也不要用它替代滚动条。",
  "debug": "排查我的边缘渐隐：重点看滚到顶时上边缘渐隐是否还留着；渐隐是否盖住了可点击内容（应该只作用在视觉层）；Safari 是否需要在遮罩上再加 -webkit-mask-image；列表很短时是否也出现了渐隐；渐隐叠加在 sticky 表头下面时是否显示成一条灰带。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "mask-image: linear-gradient(…)"
   },
   {
    "k": "SwiftUI",
    "v": ".scrollEdgeEffectStyle(.soft, for: .top)"
   },
   {
    "k": "HeroUI",
    "v": "<ScrollShadow>"
   },
   {
    "k": "CSS",
    "v": "background-attachment: local, scroll"
   }
  ],
  "rel": [
   "macos/scroll-view",
   "web/marquee",
   "web/truncation",
   "web/scroll-effects"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/scroll-effects",
  "platform": "web",
  "zh": "滚动效果（出现 / 堆叠 / 头部隐藏）",
  "en": "Scroll Reveal vs. Stacking Cards vs. Hide-on-Scroll Header",
  "api": "animation-timeline: view()",
  "tag": "随滚动变化的三种东西：淡入、卡片堆叠、头部收起",
  "aka": [
   "滚动出现动画",
   "卡片堆叠",
   "上滑隐藏头部",
   "scroll animation",
   "animate on scroll"
  ],
  "def": "三种随滚动产生的效果。滚动出现：每块内容升到视口位置时淡入并上移，用 animation-timeline: view() 或 IntersectionObserver 实现。堆叠卡片：每张卡用 position: sticky 贴住顶部，后一张压在前一张上，形成一摞。滚动隐藏头部：往下滚时头部滑走、往上滚时立刻回来。三者通病是抢滚动和卡顿，所以优先用 CSS 滚动驱动，别监听 scroll 事件算位置。",
  "phrases": [
   "滚到哪哪块内容才淡入的那个效果",
   "往下滚卡片一张张叠起来的页面",
   "往下滑头部收起来、往上滑又出现的"
  ],
  "parts": [
   {
    "n": "进入区块（Scroll reveal）",
    "c": "animation-range: entry",
    "g": "用 animation-range: entry 控制淡入生的区间，别让元素在视口外就开始动。"
   },
   {
    "n": "堆叠卡片（Stacking card）",
    "c": "position: sticky; top",
    "g": "position: sticky 加逐张递增的 top 值，配合 z-index 形成堆叠。"
   },
   {
    "n": "自动收起头部（Retracting header）",
    "c": "transform: translateY(-100%)",
    "g": "transform: translateY(-100%) 移出视口，注意别用 top 触发重排。"
   }
  ],
  "prompt": "实现滚动效果时优先用 CSS 滚动驱动动画（animation-timeline: view() / scroll()），退化成 IntersectionObserver，不要监听 scroll 事件做计算；堆叠卡片用 position: sticky 加递增 top；滚动隐藏头部用 transform 位移，并在 prefers-reduced-motion 下全部关闭。",
  "debug": "排查我的滚动效果：重点看淡入动画是否在元素还在视口外就播完了；重新滚回时是否不再触发；堆叠卡片是否把最后一张压在页脚下面；隐藏头部和顶部锚点跳转是否打架；低端设备上滚动是否明显掉帧。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "animation-timeline: view()"
   },
   {
    "k": "CSS",
    "v": "position: sticky"
   },
   {
    "k": "JavaScript",
    "v": "IntersectionObserver"
   },
   {
    "k": "Motion",
    "v": "whileInView"
   },
   {
    "k": "CSS",
    "v": "@container scroll-state(scrolled: block-start)"
   },
   {
    "k": "Headroom.js",
    "v": "new Headroom(header).init()"
   }
  ],
  "rel": [
   "web/parallax",
   "web/sticky-fixed",
   "web/scrollspy",
   "web/header-navbar",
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
  "slug": "web/scrollspy",
  "platform": "web",
  "zh": "滚动监听（目录联动）",
  "en": "Scrollspy",
  "api": "IntersectionObserver",
  "tag": "「本页目录」里那条跟着你阅读位置移动的链接",
  "aka": [
   "侧边目录高亮",
   "当前章节导航",
   "On this page",
   "toc highlight"
  ],
  "def": "滚动监听（目录联动）是一列指向页内锚点的链接（href 指向真实标题的 id），用 IntersectionObserver 观察这些章节，把 aria-current=\"location\" 和视觉高亮一起移给当前在屏幕上的那一节。它看起来像 Tabs，但完全不是：Tabs 是点一下切换同一块内容区，滚动跟随是被动反映阅读位置。",
  "phrases": [
   "右边「本页目录」跟着走的那个高亮",
   "侧边栏里当前章节亮起来",
   "阅读时长文档侧边的进度目录"
  ],
  "parts": [
   {
    "n": "本页目录栏（On-this-page rail）",
    "c": "<nav>",
    "g": "一列锚点链接，用 <nav> 包裹并给出 aria-label，方便跳读。"
   },
   {
    "n": "当前章节指示（Current-section）",
    "c": "aria-current=\"location\"",
    "g": "当前在屏幕上的章节链接，用 aria-current=\"location\" 而不是 page。"
   },
   {
    "n": "章节锚点（Section target）",
    "c": "IntersectionObserver.observe()",
    "g": "被观察的标题元素，必须有 id，且要留出吸顶头部的偏移。"
   }
  ],
  "prompt": "实现滚动监听（目录联动）：用 IntersectionObserver 观察各章节标题（rootMargin 里扣掉吸顶头部的高度），把 aria-current=\"location\" 和强调色移到当前章节的链接上；点击目录链接平滑滚动并在 URL 里保留 hash；没有 JS 时目录仍然是可用的锚点链接。",
  "debug": "排查我的滚动监听（目录联动）：重点看滚动到章节末尾时是否来回跳（多个观察项同时进入视口）；吸顶头部是否把标题盖住（需要 scroll-margin-top）；最后一个小节是否永远高亮不到（高度不足）；页面刷新后 hash 位置是否偏移；目录在移动端是否整块消失。现象是：",
  "code": [
   {
    "k": "Web API",
    "v": "IntersectionObserver"
   },
   {
    "k": "ARIA",
    "v": "aria-current=\"location\""
   },
   {
    "k": "Bootstrap",
    "v": "bootstrap.ScrollSpy"
   },
   {
    "k": "Bootstrap",
    "v": "data-bs-spy=\"scroll\""
   },
   {
    "k": "HTML",
    "v": "<nav>"
   },
   {
    "k": "Web API",
    "v": "IntersectionObserver.rootMargin"
   }
  ],
  "rel": [
   "web/tabs",
   "web/sticky-fixed",
   "web/breadcrumbs",
   "web/scroll-effects"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/selection-toolbar",
  "platform": "web",
  "zh": "选区浮动工具条 / 批量操作条",
  "en": "Bubble Menu vs. Bulk Action Bar",
  "api": "<BubbleMenu editor={editor}>",
  "tag": "选中文字时浮出的格式条，与勾选多行时出现的操作条",
  "aka": [
   "选中浮动工具条",
   "批量操作栏",
   "floating toolbar",
   "inline toolbar"
  ],
  "def": "两个东西都只在「选中」时才出现，但选的是不同的东西。选区浮动工具条（bubble menu）在选中一段文字时浮在文字上方，提供加粗、斜体、链接这类格式操作，Notion 和 Medium 都是它。批量操作条（bulk action bar）在你勾选了若干行之后出现在底部或替换掉列表上方的工具栏，先告诉你选了几条，再给出删除、导出这类批量动作。两者的共同要求是：选中清零时必须消失。",
  "phrases": [
   "选中文字后浮出来的 B I U 小条",
   "勾选几行后底部冒出的操作栏",
   "框选文字时飘在上面的菜单"
  ],
  "parts": [
   {
    "n": "已按下按钮（Pressed toggle）",
    "c": "aria-pressed",
    "g": "加粗、斜体这类开关按钮，当前状态用 aria-pressed 表示，不能只靠底色。"
   },
   {
    "n": "已选数量（Selection count）",
    "c": "selectedItemCount",
    "g": "批量条上的「已选 3 项」，让用户确认操作范围。"
   },
   {
    "n": "清空选择（Clear selection）",
    "c": "onClearSelection",
    "g": "取消全部勾选的按钮，没有选中项时整条操作栏应隐藏。"
   }
  ],
  "prompt": "做浮字工具条：监听选区变化，用 getBoundingClientRect 把工具条定位在选区上方 8px，并在贴到视口边缘时翻到下方；每个格式按钮用 aria-pressed 表示当前状态；点击工具条不能丢失选区。批量操作条只在有选中项时出现，显示已选数量与「清空选择」。",
  "debug": "排查我的浮字工具条：重点看点击按钮时选区是否被清空（需要 mousedown preventDefault）；滚动页面后工具条是否还停在旧位置；选区跨行时定位是否跑到屏幕外；批量操作条在空选中时是否还占位；操作完成后选中状态是否残留。现象是：",
  "code": [
   {
    "k": "Tiptap",
    "v": "<BubbleMenu editor={editor}>"
   },
   {
    "k": "Chakra UI",
    "v": "<ActionBar.Root open={count > 0}>"
   },
   {
    "k": "JavaScript",
    "v": "Range.getBoundingClientRect()"
   },
   {
    "k": "ARIA",
    "v": "role=\"toolbar\" + aria-pressed"
   },
   {
    "k": "React Spectrum",
    "v": "<ActionBar selectedItemCount={2} onClearSelection={…}>"
   },
   {
    "k": "Carbon",
    "v": "<TableBatchActions>"
   }
  ],
  "rel": [
   "web/popover-dropdown-tooltip",
   "web/data-table",
   "macos/context-menu",
   "web/multi-select",
   "web/toast",
   "web/floating-pill-bar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": true,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/sign-in-form",
  "platform": "web",
  "zh": "登录表单",
  "en": "Sign-in Form",
  "api": "autocomplete=\"current-password\"",
  "tag": "登录页里那些有名字的零件：眼睛、或字线、第三方按钮",
  "aka": [
   "登录页",
   "登录框",
   "login form",
   "auth form"
  ],
  "def": "登录表单除了输入框还有几个固定零件：密码框里那个「眼睛」是密码可见性开关，中间写着「或」的那条横线是登录方式分隔线，下面并排的是第三方登录按钮（Continue with Google 之类）。技术上最关键的是 autocomplete 属性：账号框写 username、密码框写 current-password，浏览器和密码管理器靠它才知道该填哪。",
  "phrases": [
   "密码框右边那个小眼睛",
   "写着「或」的那条横线",
   "用 Google 登录的那个按钮"
  ],
  "parts": [
   {
    "n": "第三方登录按钮（Federated sign-in）",
    "c": "\"Continue with Google\"",
    "g": "「使用 Google 继续」这类按钮，文案要统一成「继续 / 登录」而不是花式写法。"
   },
   {
    "n": "登录方式分隔线（Method divider）",
    "c": "\"or\"",
    "g": "中间写着「或」的横线，分隔密码登录和第三方登录。"
   },
   {
    "n": "密码可见开关（Password visibility toggle）",
    "c": "<button type=\"button\">",
    "g": "密码框右侧的眼睛，用 type=\"button\" 避免触发表单提交，并用 aria-pressed 表达状态。"
   }
  ],
  "prompt": "搭登录表单：邮箱框 autocomplete=\"username\"，密码框 autocomplete=\"current-password\"；密码可见开关用 type=\"button\" 并带 aria-label；第三方登录按钮文案统一为「使用 X 继续」；登录方式之间用「或」分隔线；失败提示不要明说「该邮箱不存在」。",
  "debug": "排查我的登录表单：重点看密码管理器是否不填密码（autocomplete 写错或缺失）；点小眼睛是否意外提交了表单；失败提示是否暴露了账号是否存在；回车提交是否只在某个输入框里有效；第三方按钮顺序是否让人误以为那是主路径。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "autocomplete=\"current-password\""
   },
   {
    "k": "HTML",
    "v": "autocomplete=\"username\""
   },
   {
    "k": "HTML",
    "v": "<input type=\"password\">"
   },
   {
    "k": "HTML",
    "v": "autocomplete=\"username webauthn\""
   },
   {
    "k": "Web API",
    "v": "navigator.credentials.get({ publicKey, mediation: \"conditional\" })"
   }
  ],
  "rel": [
   "web/form-field",
   "web/focus-ring-web",
   "web/divider",
   "web/otp-input"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/skeleton-spinner",
  "platform": "web",
  "zh": "骨架屏 / 加载转圈",
  "en": "Skeleton vs. Spinner",
  "api": "aria-busy=\"true\"",
  "tag": "两种加载提示：预览形状的灰块，与原地转的圈",
  "aka": [
   "骨架占位",
   "加载占位",
   "skeleton screen",
   "loading spinner"
  ],
  "def": "骨架屏用灰块提前画出内容的形状，减少真正内容到达时的布局跳动，让等待感觉更快——它适合结构可预测的列表和详情页。转圈适合「不知道结果长什么样」或者操作与某个具体布局无关的等待。两者在结果或错误出现后都必须立刻消失，而且骨架屏不能一直闪下去。",
  "phrases": [
   "加载时那些灰色的占位块",
   "页面出来前先显示的假内容",
   "正在加载转的那个圈"
  ],
  "parts": [
   {
    "n": "骨架块（Skeleton block）",
    "c": "Skeleton",
    "g": "代表图片或卡片的灰块，尺寸要尽量贴近真实内容，避免加载完跳动。"
   },
   {
    "n": "骨架文本行（Skeleton line）",
    "c": "Skeleton",
    "g": "代表文字的多条灰条，行宽应有变化，不要等长。"
   },
   {
    "n": "微光扫过（Shimmer）",
    "c": "@keyframes",
    "g": "在骨架上移动的高光，暗示正在加载；prefers-reduced-motion 时应关闭。"
   },
   {
    "n": "转圈轨道与弧（Spinner）",
    "c": "role=\"status\"",
    "g": "一个圆加一段旋转的弧线，需要 role=\"status\" 和可读的加载文案。"
   }
  ],
  "prompt": "加载态分两种：结构可预测时用骨架屏按真实布局画灰块，内容到达后原地替换、不发生布局跳动；结构未知时用 spinner 并加 role=\"status\" 与 aria-label=\"加载中\"；容器上设 aria-busy=\"true\"，加载完成后移除；超过 300ms 才显示，避免一闪而过。",
  "debug": "排查我的加载态：重点看骨架尺寸和真实内容差距过大导致加载完页面跳动；加载失败后骨架还一直闪；骨架屏是否被读屏念成一堆无内容的元素（应整块 aria-hidden 并只播报一次状态）；spinner 在白色卡片上几乎看不见；内容已从缓存渲染却还显示骨架。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "aria-busy=\"true\""
   },
   {
    "k": "shadcn/ui",
    "v": "Skeleton"
   },
   {
    "k": "ARIA",
    "v": "role=\"status\""
   }
  ],
  "rel": [
   "web/empty-state",
   "web/toast",
   "web/focus-ring-web",
   "web/text-scramble",
   "web/card",
   "web/text-animations"
  ],
  "kind": "panel",
  "hot": 60,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/spring",
  "platform": "web",
  "zh": "弹簧动画",
  "en": "Spring Animation",
  "api": "transition={{ type: \"spring\", stiffness, damping }}",
  "tag": "带物理感的动效，会冲过目标再回弹着停稳",
  "aka": [
   "弹性动画",
   "回弹动效",
   "spring physics",
   "bouncy animation"
  ],
  "def": "弹簧动画的特征是过冲：元素冲过目标位置，再回弹着停下。它由刚度、阻尼、质量三个参数决定，而不是一段固定时长；好处是中途重新指定目标时能自然接上，所以手势驱动的界面几乎都用弹簧。缺点是参数调不好就变成廉价的 Q 弹，界面上一般只用很轻微的过冲。",
  "phrases": [
   "按钮弹出后抖一下的那种动画",
   "拖拽松手后自然回位的动效",
   "有回弹感的下拉刷新"
  ],
  "parts": [
   {
    "n": "过冲（Overshoot）",
    "c": "damping",
    "g": "由阻尼控制：阻尼越低回弹越明显，界面动效一般把过冲控制在 5% 以内。"
   }
  ],
  "prompt": "用弹簧物理做交互动效：stiffness 约 300–500、damping 约 30–40、mass 为 1，让过冲控制在几个像素内；只用于跟随手势或需要连续重定向的场景，普通状态切换还是用缓动曲线；prefers-reduced-motion 下换成瞬时切换。",
  "debug": "排查我的弹簧动画：重点看是否持续抖动停不下来（阻尼太低）；小屏上过冲是否把元素推出视口；快速连点时是否叠加出多个动画实例；弹簧是否需要等时长才能结束，导致后续逻辑延迟；在低刷新率设备上是否看起来一跳一跳。现象是：",
  "code": [
   {
    "k": "Motion",
    "v": "transition={{ type: \"spring\", stiffness, damping }}"
   },
   {
    "k": "CSS",
    "v": "linear(…)"
   },
   {
    "k": "React",
    "v": "react-spring"
   },
   {
    "k": "SwiftUI",
    "v": ".spring(response:dampingFraction:)"
   }
  ],
  "rel": [
   "web/easing",
   "web/toast",
   "web/parallax",
   "web/number-animations"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/status-dot",
  "platform": "web",
  "zh": "状态圆点",
  "en": "Status Dot (Presence Indicator)",
  "api": "<PresenceBadge status=\"available\" />",
  "tag": "头像角上那个小圆点，表示在线、离开、忙碌或直播中",
  "aka": [
   "在线状态点",
   "在线指示灯",
   "presence dot",
   "online indicator"
  ],
  "def": "状态圆点是一个没有数字也没有文字的小实心圆，一般压着头像的右下角，或者贴在行标签旁边，颜色只承载一个状态：在线、离开、忙碌、离线或警告。直播中的点常带一圈向外扩散又淡出的光环（ping）。它不是计数角标——那个里面有数字；也不是装饰点，所以必须同时提供文字或 aria-label，否则色盲用户什么也得不到。",
  "phrases": [
   "头像右下角那个绿色的点",
   "显示谁在线的那个小灯",
   "会一跳一跳的红点"
  ],
  "parts": [
   {
    "n": "状态点（Status dot）",
    "c": "PresenceBadge",
    "g": "直径 6–10px 的实心圆，颜色只是辅助，必须配文字或无隐藏文本。"
   },
   {
    "n": "状态值（Status state）",
    "c": "status=\"away\"",
    "g": "在线 / 离开 / 勿扰 / 离线，同一个点换色，形状最好也略作区分。"
   },
   {
    "n": "扩散光环（Ping halo）",
    "c": "animate-ping",
    "g": "直播中那种向外扩并淡出的光圈，prefers-reduced-motion 下要停掉。"
   },
   {
    "n": "分隔描边（Separation ring）",
    "c": "border",
    "g": "点与头像之间那圈背景色描边，没有它点会糊进头像里。"
   }
  ],
  "prompt": "做状态圆点：一个小实心圆压在头像右下角，外面留 2px 背景色描边；颜色之外必须有文字或 aria-label（如「林墨，在线」）；直播中的扩散光环用两层动画实现，并在 prefers-reduced-motion 下禁用。",
  "debug": "排查我的状态点：重点看只靠颜色表达状态；点没有描边导致和头像混在一起；扩散动画在页面不可见时仍在跑；离线状态是否干脆不显示（用户会以为是 bug）；头像很小时点是否盖住了脸。现象是：",
  "code": [
   {
    "k": "Fluent UI",
    "v": "<PresenceBadge status=\"available\" />"
   },
   {
    "k": "Material UI",
    "v": "<Badge variant=\"dot\">"
   },
   {
    "k": "Ant Design",
    "v": "<Badge status=\"success\" />"
   },
   {
    "k": "Ant Design",
    "v": "<Badge dot>"
   },
   {
    "k": "Tailwind CSS",
    "v": "animate-ping"
   },
   {
    "k": "CSS",
    "v": "border"
   }
  ],
  "rel": [
   "web/badge-chip-pill",
   "web/avatar-group",
   "web/chat-bubble",
   "web/progress-indicators",
   "web/product-tour"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/steps",
  "platform": "web",
  "zh": "步骤条",
  "en": "Steps",
  "api": "aria-current=\"step\"",
  "tag": "结账或向导顶部那排编号圆圈，一圆一步",
  "aka": [
   "进度步骤",
   "分步向导",
   "wizard",
   "step indicator"
  ],
  "def": "步骤条把流程拆成几个阶段：每个阶段一个带标题的编号圆点，圆点之间用连接线连起来。已经完成的阶段把数字换成勾，当前阶段用 aria-current=\"step\" 标记，还没走到的阶段保持灰。注意别把它和 macOS 的 Stepper 混为一谈——NSStepper 是那个上下小箭头，用来加减一个数字。",
  "phrases": [
   "结账流程上面那排 1 2 3",
   "引导流程顶部的步骤圆圈",
   "带勾和未完成圆圈的进度条"
  ],
  "parts": [
   {
    "n": "步骤圆点（Step indicator）",
    "c": "Steps.Indicator",
    "g": "带编号的圆，完成态换成勾号，并保留「第 N 步」的可读文本。"
   },
   {
    "n": "连接线（Step connector）",
    "c": "<StepConnector />",
    "g": "圆点之间的线，已走过的那段通常会被填色。"
   },
   {
    "n": "已完成步骤（Completed step）",
    "c": "Steps.Status",
    "g": "走过的阶段，视觉上弱化，但仍应能点击回看（如果允许回退）。"
   },
   {
    "n": "当前步骤（Current step）",
    "c": "aria-current=\"step\"",
    "g": "正在填写的阶段，用 aria-current=\"step\" 标注，不要只换颜色。"
   },
   {
    "n": "步骤标题（Step label）",
    "c": "<StepLabel />",
    "g": "圆点下方的短标题，移动端常省略成只留当前这一条。"
   }
  ],
  "prompt": "做步骤条：用有序列表 <ol> 加 aria-current=\"step\"，完成的步骤显示勾并保留可读文本「已完成」，未来步骤保持灰；步骤之间不要做成可跳转链接，除非业务真的允许跳步；移动端折叠成「第 2 步 / 共 4 步」。",
  "debug": "排查我的步骤条：重点看当前步骤是否只靠颜色区分；完成态和未完成态的对比度是否足够；流程返回上一步时已填数据是否丢失；步骤名过长是否把圆点挤成两行；横向步骤在窄屏是否溢出成横向滚动。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "aria-current=\"step\""
   },
   {
    "k": "HTML",
    "v": "<ol>"
   },
   {
    "k": "Material UI",
    "v": "<Stepper activeStep={2}>"
   },
   {
    "k": "Ant Design",
    "v": "<Steps current={2} items={items} />"
   },
   {
    "k": "Chakra UI",
    "v": "<Steps.Root step={2} count={4}>"
   },
   {
    "k": "Material UI",
    "v": "<StepConnector />"
   }
  ],
  "rel": [
   "web/pagination",
   "web/breadcrumbs",
   "web/tabs",
   "web/progress-indicators",
   "macos/stepper",
   "web/timeline",
   "web/product-tour"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/sticky-fixed",
  "platform": "web",
  "zh": "吸顶与固定定位",
  "en": "Sticky vs. Fixed Positioning",
  "api": "position: sticky",
  "tag": "两种让元素保持可见的办法，参照物完全不同",
  "aka": [
   "吸顶",
   "固定定位",
   "sticky",
   "position fixed"
  ],
  "def": "两者都能让元素「一直看得见」，但参照系不同。sticky 是元素在正常流里，滚到指定阈值就贴住（贴在最近的滚动容器上），父容器结束它就跟着走。fixed 是相对视口定位，完全脱离文档流，滚动时一动不动，所以更容易挡住内容、也更需要在移动端做安全区处理。选 sticky 通常更安全：它能自然退出，也不会破坏父容器的布局。",
  "phrases": [
   "滚动时表头一直贴在上面的那种",
   "一直在右下角不动的按钮",
   "吸顶之后就固定住的那一条"
  ],
  "parts": [
   {
    "n": "吸顶元素（Sticky element）",
    "c": "top",
    "g": "position: sticky 加 top 阈值，父容器没有 overflow: hidden 才能生效。"
   },
   {
    "n": "固定元素（Fixed element）",
    "c": "position: sticky",
    "g": "position: fixed 相对视口定位，需要处理安全区和内容遮挡。"
   }
  ],
  "prompt": "优先用 position: sticky 做吸顶（表头、目录、筛选栏），阈值用 top: 64px 之类的头部高度；需要脱离文档流常驻的（悬浮按钮、客服）才用 position: fixed，并为内容区补上等高内边距和安全区。",
  "debug": "排查我的吸顶：重点看父级是否有 overflow: hidden / auto 导致 sticky 失效；吸顶元素是否比容器先结束；吸顶后 z-index 是否被后面的卡片盖住；fixed 元素在 iOS 键盘弹出时是否乱跳；两段吸顶元素是否互相重叠。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "position: sticky"
   },
   {
    "k": "CSS",
    "v": "position: fixed"
   },
   {
    "k": "CSS",
    "v": "top"
   }
  ],
  "rel": [
   "macos/toolbar",
   "macos/sidebar",
   "web/popover-dropdown-tooltip",
   "web/header-navbar",
   "web/parallax",
   "web/scrollspy",
   "web/floating-buttons",
   "web/scroll-effects",
   "web/floating-pill-bar"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/switch-checkbox-radio",
  "platform": "web",
  "zh": "开关 / 复选框 / 单选框",
  "en": "Switch vs. Checkbox vs. Radio",
  "api": "<input type=\"checkbox\" role=\"switch\">",
  "tag": "开关管一个设置的开关，复选管多选，单选管互斥",
  "aka": [
   "切换开关",
   "勾选框",
   "单选按钮",
   "toggle switch",
   "checkbox"
  ],
  "def": "三个长得像但语义完全不同。开关（switch）控制一个设置的即时生效，通常是「开 / 关」两态，点了立刻生效不需要保存。复选框（checkbox）用来独立地多选，勾不勾彼此不影响。单选框（radio）在同一组里互斥，选一个就取消其他。用错最典型的症状是：用开关做「同意条款」，用户一滑就被迫同意了。",
  "phrases": [
   "设置里那个可以左右拨的开关",
   "可以勾好几个的小方框",
   "只能选一个的圆点"
  ],
  "parts": [
   {
    "n": "开关滑块（Switch thumb）",
    "c": "role=\"switch\"",
    "g": "左右滑动的那个圆点，是开关里唯一在动的部分；点击整条轨道都能切换，别把点击区只留在这个圆点上。"
   },
   {
    "n": "开关轨道（Switch track）",
    "c": "role=\"switch\"",
    "g": "滑块滑动的胶囊形底槽，开/关靠底色区分状态，role=\"switch\" 挂在这一层。"
   },
   {
    "n": "复选框勾选（Checkbox checkmark）",
    "c": "<input type=\"checkbox\">",
    "g": "方框里出现的那道勾，支持 indeterminate 的第三种状态用于「部分选中」。"
   },
   {
    "n": "单选框圆点（Radio dot）",
    "c": "<input type=\"radio\">",
    "g": "被选中的圆圈里填实的圆点；同一 name 成组互斥，方向键在组内切换，Tab 只停在选中的那一个。"
   }
  ],
  "prompt": "按语义选控件：需要立即生效的单一设置用 switch（role=\"switch\" + aria-checked）；可多选且互不影响用 checkbox；一组互斥选项用同 name 的 radio；永远用原生 input 而不是 div 模拟，视觉样式用 appearance: none 自己画。",
  "debug": "排查我的选择控件：重点看是否用 switch 承载需要点「保存」才生效的设置；是否用 checkbox 做互斥选择；视觉上是开关但语义是 checkbox（读屏会念错）；禁用态是否只是变淡但仍可点击；整行标签点击是否没能切换。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<input type=\"checkbox\" role=\"switch\">"
   },
   {
    "k": "HTML",
    "v": "<input type=\"checkbox\">"
   },
   {
    "k": "HTML",
    "v": "<input type=\"radio\">"
   },
   {
    "k": "shadcn/ui",
    "v": "Switch"
   },
   {
    "k": "shadcn/ui",
    "v": "Checkbox"
   }
  ],
  "rel": [
   "web/toggle-group",
   "web/badge-chip-pill",
   "web/focus-ring-web",
   "macos/segmented-control",
   "web/multi-select",
   "web/choice-cards"
  ],
  "kind": "panel",
  "hot": 82,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/tabs",
  "platform": "web",
  "zh": "标签页",
  "en": "Tabs",
  "api": "role=\"tablist\"",
  "tag": "一排标签，点哪个就换下面同一块内容区",
  "aka": [
   "选项卡",
   "标签切换",
   "tab panel",
   "segmented tabs"
  ],
  "def": "标签页是一行标签加一块共享的内容区：同一时刻只显示一个面板，点另一个标签就整块换掉。它必须用 role=\"tablist\" / \"tab\" / \"tabpanel\" 三件套，并且实现方向键切换——这是 Tabs 和普通导航链接唯一真正的区别：标签不是跳转页面，而是切换同一页面内的区域。如果标签很多或者需要嵌套多级，那更应该用侧边导航或分页。",
  "phrases": [
   "点一下换下面的内容的那排标签",
   "有下划线跟着走的切换条",
   "同一页里切来切去的几个面板"
  ],
  "parts": [
   {
    "n": "标签列表（Tablist）",
    "c": "role=\"tablist\"",
    "g": "role=\"tablist\"，里面每个角色为 tab 的按钮，选中项用 aria-selected=\"true\"。"
   },
   {
    "n": "标签（Tab）",
    "c": "aria-selected=\"true\"",
    "g": "可聚焦的按钮，方向键在标签之间移动，Home/End 跳到首尾。"
   },
   {
    "n": "面板（Tabpanel）",
    "c": "role=\"tabpanel\"",
    "g": "tabpanel 区域，用 aria-labelledby 指回对应的标签，未激活时隐藏。"
   }
  ],
  "prompt": "实现标签页：容器 role=\"tablist\"，按钮 role=\"tab\" 并维护 aria-selected 与 tabindex（选中项 tabindex=0，其余 -1），支持左右方向键和 Home/End；面板 role=\"tabpanel\" 用 aria-labelledby 关联，未选中时加 hidden；URL 里可选同步选中项。",
  "debug": "排查我的标签页：重点看 Tab 键是否逐个经过所有标签（应该只停在选中的那个）；方向键是否无效；切换后焦点是否丢失；隐藏的面板内容是否还能被 Tab 进入；标签很多时是否没有横向滚动而挤成两行；加载中的面板是否显示了错误的空状态。现象是：",
  "code": [
   {
    "k": "ARIA",
    "v": "role=\"tablist\""
   },
   {
    "k": "ARIA",
    "v": "role=\"tab\""
   },
   {
    "k": "ARIA",
    "v": "role=\"tabpanel\""
   },
   {
    "k": "Radix",
    "v": "Tabs"
   }
  ],
  "rel": [
   "web/accordion",
   "web/toggle-group",
   "macos/segmented-control",
   "web/carousel",
   "web/pagination",
   "web/steps",
   "web/scrollspy",
   "web/bottom-navigation"
  ],
  "kind": "panel",
  "hot": 94,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/text-animations",
  "platform": "web",
  "zh": "文字动画",
  "en": "Typewriter vs. Rotating Words vs. Text Shimmer",
  "api": "background-clip: text",
  "tag": "文字自己打字、换词、或在 AI 思考时泛着光",
  "aka": [
   "打字机效果",
   "轮播文字",
   "文字微光",
   "typewriter",
   "text shimmer"
  ],
  "def": "三种让文字动起来的方式。打字机是一字一字出现，末尾带一个闪烁光标；轮播词是把同一位置上的词一个个换掉（比如「为设计师 / 为开发者 / 为产品经理」）；文字微光是在 AI 正在生成时，让文字上扫过一道渐变高光。三者都容易变成噪音，所以动画应当短暂、可跳过，并在 prefers-reduced-motion 下直接显示最终文字。",
  "phrases": [
   "一个字一个字打出来的标题",
   "几个词来回轮换的那句话",
   "AI 思考时文字上闪过的一道亮光"
  ],
  "parts": [
   {
    "n": "打字机（Typewriter）",
    "c": "cursorStyle (Magic UI TypingAnimation)",
    "g": "逐字显示加闪烁光标，需要 aria-live=\"off\" 防止读屏逐个字母念。"
   },
   {
    "n": "轮播词（Rotating words）",
    "c": "<WordRotate> (Magic UI)",
    "g": "固定宽度或自适应宽度的词槽，切换时避免整句文字左右跳动。"
   },
   {
    "n": "文字微光（Shimmer）",
    "c": "background-clip: text",
    "g": "background-clip: text 配移动的渐变，只用于生成中状态，结束后立刻收掉。"
   }
  ],
  "prompt": "做文字动画：打字机用逐字定时器加一个光标块，读屏读完整句子（aria-live=\"off\" 或提供完整静态文本）；轮播词给词槽固定最小宽度避免抖动；AI 生成中的微光用 background-clip: text 加移动渐变，生成结束立刻停止；prefers-reduced-motion 下全部静态化。",
  "debug": "排查我的文字动画：重点看读屏是否把每个字母单独念出来；轮播换词时整行是否左右弹跳；打字机在长文本上是否慢到让人等；微光是否在内容已生成后还在闪；动画是否让页面 CLS 变差（文字占位宽度变化）。现象是：",
  "code": [
   {
    "k": "CSS",
    "v": "background-clip: text"
   },
   {
    "k": "CSS",
    "v": "steps()"
   },
   {
    "k": "shadcn/ui",
    "v": "shimmer"
   },
   {
    "k": "Magic UI",
    "v": "<TypingAnimation>"
   },
   {
    "k": "Magic UI",
    "v": "<WordRotate>"
   },
   {
    "k": "motion-primitives",
    "v": "<TextShimmer>"
   }
  ],
  "rel": [
   "web/text-scramble",
   "web/skeleton-spinner",
   "web/marquee",
   "macos/insertion-caret",
   "web/number-animations"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/text-scramble",
  "platform": "web",
  "zh": "文字乱码（解码效果）",
  "en": "Text Scramble (Decode Effect)",
  "api": "ScrambleTextPlugin",
  "tag": "随机字符乱跳一阵，最后落成真正的文字",
  "aka": [
   "解码效果",
   "乱码归位",
   "matrix text",
   "shuffle text"
  ],
  "def": "乱码解码是先让每个字符位随机闪动一串无用字符，再逐位收敛成真正的文字，像老电影里的解码过程。经典实现是 GSAP 的 ScrambleTextPlugin，手写版就是一个 requestAnimationFrame 循环，为每个字符设定各自的收敛截止时间。它比打字机更「用力」，所以只在标题或一次性的状态切换上用。",
  "phrases": [
   "文字先乱码再变正常的那个效果",
   "黑客帝国那样的解码文字",
   "切页面时数字乱跳一下"
  ],
  "parts": [
   {
    "n": "字符翻滚（Glyph churn）",
    "c": "chars (ScrambleTextPlugin)",
    "g": "每一位在其收敛时间之前反复替换成随机字符，收敛时间应错开而不是同时结束。"
   }
  ],
  "prompt": "实现乱码解码：为每个字符设定不同的收敛截止时间，在截止前用 requestAnimationFrame 不断替换成随机字符，全部收敛后停止循环；容器提供 aria-label 写真实文案、内部乱码块设 aria-hidden；prefers-reduced-motion 下直接显示最终文字。",
  "debug": "排查我的解码文字：重点看动画期间读屏是否把乱码念出来；循环是否没有在收敛后停止导致 CPU 一直跑；宽度固定的等宽数字是否跳动（用 tabular-nums 或固定字符宽）；中文被替换成半个字符导致宽度抖动；离开页面后 requestAnimationFrame 是否还在跑。现象是：",
  "code": [
   {
    "k": "GSAP",
    "v": "ScrambleTextPlugin"
   },
   {
    "k": "JS",
    "v": "requestAnimationFrame + charset swap"
   },
   {
    "k": "CSS",
    "v": "font-variant-numeric: tabular-nums"
   },
   {
    "k": "A11y",
    "v": "aria-label + aria-hidden churn"
   }
  ],
  "rel": [
   "web/marquee",
   "web/skeleton-spinner",
   "web/text-animations",
   "web/number-animations"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 },
 {
  "slug": "web/three-dots",
  "platform": "web",
  "zh": "三个点（更多菜单）",
  "en": "The Three Dots (Overflow Menu)",
  "api": "<button>",
  "tag": "横三点、竖三点、三条线，各自代表完全不同的东西",
  "aka": [
   "更多按钮",
   "省略号菜单",
   "kebab menu",
   "meatball menu",
   "overflow menu"
  ],
  "def": "三个横点（英文戏称 meatball）和三个竖点（kebab）通常打开「更多」菜单，里面是这个条目的次要操作；三条横线是汉堡按钮，打开的是整站导航（一般是抽屉）。还有一种更隐蔽的：文字标签里的省略号，那只是被截断，不是按钮。三个都长得像，但行为完全不同，别混用。",
  "phrases": [
   "每行最右边那三个点",
   "竖着三个点的更多按钮",
   "图标右上角那个省略号"
  ],
  "parts": [
   {
    "n": "横向三点（Meatball / More）",
    "c": "button[aria-haspopup=\"menu\"]",
    "g": "多用于列表行尾，点击打开该条目的次要操作菜单（aria-haspopup=\"menu\"）。"
   },
   {
    "n": "纵向三点（Kebab）",
    "c": "button[aria-haspopup=\"menu\"]",
    "g": "多用于卡片或面板右上角，功能同上，只是方向不同。"
   },
   {
    "n": "三条横线（Hamburger）",
    "c": "button[aria-controls]",
    "g": "打开导航而不是操作菜单，用 aria-controls 指向它展开的那块区域。"
   },
   {
    "n": "文字省略号（Command ellipsis）",
    "c": "<button>Open…</button>",
    "g": "按钮文字里的「打开…」表示会弹出对话框，是文案约定，不是图标按钮。"
   }
  ],
  "prompt": "区分三种点：条目操作菜单用三点图标并带 aria-haspopup=\"menu\" 和 aria-expanded，导航入口用三条横线并带 aria-controls；图标按钮必须有 aria-label（如「更多操作」），不要只靠图标表意。",
  "debug": "排查我的三点菜单：重点看三个点是否被做成了没有 aria-label 的图标按钮；菜单打开后方向键是否无法在项间移动；点外部是否不关闭；在触屏上命中区域是否小于 44px；把「截断的省略号」也做成了按钮让人误点。现象是：",
  "code": [
   {
    "k": "HTML",
    "v": "<button>"
   },
   {
    "k": "ARIA",
    "v": "aria-haspopup=\"menu\""
   },
   {
    "k": "ARIA",
    "v": "aria-expanded=\"true|false\""
   },
   {
    "k": "CSS",
    "v": "text-overflow: ellipsis"
   }
  ],
  "rel": [
   "web/truncation",
   "web/popover-dropdown-tooltip",
   "web/dialog-drawer-sheet",
   "macos/context-menu",
   "web/scrim",
   "web/hamburger-menu",
   "web/chat-bubble",
   "web/waffle-menu"
  ],
  "kind": "panel",
  "hot": 0,
  "isNew": false,
  "auto": false,
  "addedAt": ""
 }
]
);
