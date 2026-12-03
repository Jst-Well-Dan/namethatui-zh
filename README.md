# NameThatUI 中文版

**线上地址：<https://jst-well-dan.github.io/namethatui-zh/>**

namethatui.com 的中文复刻：**UI 的视觉词典**。用大白话描述界面上的那个零件，就能拿到它的真名、对应的 API 符号，以及一段可以直接粘给 AI 编程助手的 Prompt。

- 101 个词条（Web 66 · macOS 35），中英对照
- 首页：即时搜索、平台筛选、最新 / 热门 / 随机排序、卡片内嵌 live demo、深浅主题
- 详情页：口语说法 → 定义 → 解剖标注（悬停高亮图里对应部位）→ Prompt → Debug Prompt → 代码名称对照 → 相关词条
- ⌘K 命令面板、双击单词查词、复制 Prompt / 复制整页 Markdown
- 纯静态：无框架、无构建、无依赖，双击 `index.html` 即可

## 快速开始

```bash
# 方式一：直接打开（hash 路由，无需服务器）
# 双击 index.html

# 方式二：本地服务器（推荐，行为最接近线上）
python -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

部署：把整个目录（`index.html` + `assets/` + `data/`）传到任意静态托管即可，不需要 Node。

## 目录结构

```
index.html              单页外壳：页头、命令面板、页脚
assets/
  style.css             设计令牌 + 全部样式（浅色/深色双主题）
  app.js                路由、搜索、筛选、命令面板、查词、复制
  demos.js              80+ 个定制 demo 渲染器（含通用示意图兜底）
  demos-extra.js        补充 demo（macOS 控件、日历、遮罩等）
  motion.css            从上游抽取的动效真值（时序曲线 + 命名 keyframes），自动生成
data/terms-1..7.js      生成的词条数据（window.NTUI_TERMS）
data/motion.json        上游动效原始数值（曲线、时长、keyframes 来源）
content/
  chunk-1..7.json       中文词条源文件（**改内容改这里**）
  _ref.json             结构参考：slug / api / 代码名称 / 解剖部件代码 / 相关词条
build.py                合并 content/*.json + _ref.json → data/terms-*.js
tools/qa-shot.mjs       用 CDP 精确设定视口截图
tools/demo-audit.mjs     demo 漂移审计：我们自绘的 vs 上游的，分五档
tools/extract-motion.mjs 从上游抽动效真值 → assets/motion.css + data/motion.json
tools/qa-test.mjs       交互冒烟测试（搜索、面板、详情、查词、移动端溢出、全路由）
```

## 词条数据格式

`content/chunk-*.json` 是一个数组，每个元素：

```json
{
  "slug": "web/toast",            // 唯一 id，也决定 URL #/web/toast
  "zh": "轻提示",                  // 中文名（卡片标题）
  "en": "Toast (Snackbar)",       // 英文名（详情页副标题）
  "aka": ["操作提示", "snackbar"], // 「也叫…」
  "tag": "操作完成后在角落一闪即逝、不打断你的小提示",  // 卡片一句话（≤ 34 字）
  "def": "轻提示是操作后出现在屏幕角落的一条短消息……",  // 详情页定义（2–3 句）
  "phrases": ["角落里那个一闪就没的小提示"],            // 「你会怎么描述它」
  "parts": [                                            // 解剖：按顺序对应 _ref.json 里的部件
    { "n": "提示视口（Toast viewport）", "g": "所有轻提示堆叠出现的固定角落容器……" }
  ],
  "prompt": "用 role=\"status\" 的 live region ……",      // 粘给 AI 的实现指令
  "debug": "排查我的轻提示：重点看是否没有 live region ……现象是：",  // 排错指令
  "kind": "panel"                                       // 可选：无定制 demo 时的示意图类型
}
```

`api`、`code`（代码名称对照表）、`rel`（相关词条）、每个部件的 `c`（代码符号）由 `build.py` 从 `content/_ref.json` 自动补齐。

`kind` 可选值：`panel`（默认，控件行示意）、`window`（macOS 窗口壳）、`menu`（菜单列表）、`layout`、`motion`、`text`、`table`、`chart`、`pointer`。

### 重新构建

改完 `content/*.json` 后：

```bash
python build.py
# entries: 101 / content: 101  missing-ref: []
```

脚本会输出缺失引用、缺部件、缺 Prompt 的 slug，按提示补即可。

## 加一个新词条

1. 在 `content/_ref.json` 里加一条结构参考（slug、platform、api、code、anatomy 的 name/code、related）。
2. 在任意 `content/chunk-*.json` 里加中文内容（字段见上）。
3. 如果想给它做一个真正的 demo，在 `assets/demos.js` 的 `D` 里加 `D['slug 末段'] = () => \`…\``；返回的 HTML 用 `data-part="N"` 标出解剖部位，悬停右侧列表时会自动高亮。
4. `python build.py`。
5. `python -m http.server 8765` 看一眼。

## 交互约定

| 操作 | 行为 |
| --- | --- |
| ⌘K / Ctrl K | 打开命令面板（支持中文名、英文名、别名、API、口语描述，按匹配度排序） |
| ↑ ↓ / ↵ / Esc | 面板内移动 / 打开 / 关闭 |
| 双击任意单词 | 弹出小卡：命中词条则给出中文名与简介，否则提供「搜这个词」 |
| 悬停解剖条目 | 左侧 demo 中对应部件亮起紫色描边并浮出编号标签 |
| 主题按钮 | 浅色 / 深色切换，首次跟随系统，之后记住选择 |

## 上游自动同步（每周一次，草稿待人审）

上游新增词条后，GitHub Actions 起草中文 → 开 PR → 你点 merge 才上线。没有新增就完全不打扰你。

`.github/workflows/upstream-autosync.yml`，每周一 09:17 北京时间（`17 1 * * 1`），也可手动触发：

1. 抓 `sitemap.xml` + `feed.xml`（云主机 IP 被 Cloudflare 403 时自动走 `r.jina.ai` 代理）；
2. 与 `tools/upstream-snapshot.json` 比对，取出新增 slug；
3. 抓详情页，拿到英文标题、API、解剖部件、代码名称对照；
4. 调 LLM（任何 OpenAI 兼容端点）起草中文：注入已收 101 条译名做术语表，校验长度、条数、部件一一对应、禁用译法，不合格重试一次；
5. 写入 `content/chunk-auto.json` + `content/_ref.json`，跑 `build.py` 重新生成 `data/terms-*.js`；
6. 推分支 `upstream/YYYY-Www` 并开 PR，**把你设为 reviewer** —— GitHub 默认就会发一封「review requested」邮件给你；
7. 你 merge → Pages 自动重建。想改中文就在网页上编辑 `content/chunk-auto.json`，PR 会自动更新。

PR 正文第一行会 `@` 你：这是通知的**保底通道**——GitHub 的 @mention 邮件默认一定发；`review requested` 只在「PR 作者不是被请求人」时生效（真实运行时作者是 `github-actions[bot]`，所以两者都会到）。

没有新增时不会开 PR、不发通知，最多提交一行 `lastChecked`（`chore(upstream): 每周检查，上游无新增`），让「使用说明」页的同步状态保持真实。

### 检测两个维度，处置分三类

周任务不只盯「新增了谁」，而是两维度一起看：

1. **词条维度** —— sitemap 的 slug 集合（新增 / 移除）+ 每个 `<url>` 里的 `<lastmod>`（已有词条被修改）。lastmod 存进 `tools/upstream-snapshot.json` 的 `lastmod` 字段；旧快照没有这个字段时，第一次只建基线，不会把 101 条全报成「变了」。
2. **动效维度** —— 重跑 `extract-motion.mjs`；`assets/motion.css` 变了就说明上游调了曲线或时长。

处置按变更类型分开，因为风险不一样：

| 变更 | 处置 | 为什么 |
| --- | --- | --- |
| 新词条 | LLM 起草中文 → 开 PR 等审 | 已有流程 |
| 动效数值变了 | **直接提交** `assets/motion.css` | 是事实性数字，没有译法争议 |
| 已有词条改了 | 不自动改中文，只跑 `demo-audit` 把漂移写进 PR 正文 | 中文是人工资产，机器覆盖会冲掉 371 条译法 |

本地演练这三步：

```bash
node tools/upstream-watch.mjs --changed-slugs    # 只打印变了的 slug（逗号分隔，日志走 stderr）
node tools/demo-audit.mjs --only web/spring,web/tabs --out .cache/demo-drift.changed.json
node tools/extract-motion.mjs --refresh          # 重新抽动效真值
```

`--changed-slugs` 的 stdout 只有 slug 列表，可以直接 `slugs=$(node tools/upstream-watch.mjs --changed-slugs 2>/dev/null)`；退出码 `2` 表示本次有变化。

### 启用（一次性配置）

在仓库 Settings → Secrets and variables → Actions 添加：

| Secret | 必填 | 说明 |
| --- | --- | --- |
| `LLM_API_KEY` | 是 | 供应商的 API key；没有它，检测到新增时 workflow 会红叉提示，不会改站点 |
| `LLM_BASE_URL` | 否 | OpenAI 兼容端点，默认 `https://api.deepseek.com/v1` |
| `LLM_MODEL` | 否 | 默认 `deepseek-chat` |

常见组合：

| 供应商 | `LLM_BASE_URL` | `LLM_MODEL` |
| --- | --- | --- |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| Moonshot | `https://api.moonshot.cn/v1` | `moonshot-v1-8k` |
| 通义（兼容模式） | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen-plus` |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o-mini` |

邮件不用另配：PR 的 reviewer 通知就是 GitHub 自带的邮件。想换更正式的邮件（自定义正文、可存档），再加 `RESEND_API_KEY` / `MAIL_TO` / `MAIL_FROM` 三个 secret，用 Resend 补发一份即可。

成本很低：只在检测到新词条时才调用，一条词条一次请求（约 5k 输入 / 1.5k 输出 token）。

### 本地预演

```bash
node tools/upstream-watch.mjs                                  # 只检测，出报告
LLM_API_KEY=sk-xxx node tools/upstream-sync.mjs --dry          # 只起草，打印结果不落盘
LLM_API_KEY=sk-xxx node tools/upstream-sync.mjs --max 8        # 最多处理 8 条
LLM_API_KEY=sk-xxx node tools/upstream-sync.mjs --only web/foo # 只处理指定词条
```

退出码：`0` 无变化或全部成功 · `2` 部分失败（报告写进 PR）· `3` 抓取或构建失败 · `4` 检测到新增但未配置 key。

### 质量守门

- **术语表注入**：把已有 101 条的中英对照和同平台部件叫法塞进 prompt，新词条不会自成一套。
- **结构化校验**：`zh ≤ 28 字`、`tag 6–40`、`def 40–380`、`phrases 2–5`、`parts 必须与原文部件数一一对应`、禁用译法黑名单（如「折叠的祖先」「附窗」）。
- **不编造 API**：`api`、代码名称、部件里的代码符号全部来自抓取结果，模型只写中文与释义。
- **失败不污染**：校验不过重试一次，仍失败就不写入；站点保持原状。
- **人工优先**：自动条目带 `auto: true`，详情页会标注「由 AI 自动补全，欢迎提 PR 修订」；删掉该字段就不再显示标注。

### 只想要通知、不想碰 PR

`node tools/upstream-watch.mjs --markdown r.md` 只检测出报告；或者直接订阅上游 RSS：<https://namethatui.com/feed.xml>。

## 术语取舍

中文 UI 叫法不统一，同一个东西常有三种说法。这里的顺序是：

1. **有官方中文就照官方**：Apple 中文 HIG 的「颜色池」「级别指示器」「菜单栏附加项」「插入点」「窗口附着面板」。
2. **组件库有公认译法就用组件库的**：折叠面板（Collapse）、标签页（Tabs）、表单项（Form.Item）、文字提示（Tooltip）、气泡卡片（Popover）。
3. **没有公认译法就中英并列**：Sheet、Chip、Toast、Popover —— 中文名后面保留英文原名。
4. **解剖部件一律「中文（English）」**：组件库之间译法差异最大，英文原名才是能拿去搜文档的那个。

因此 `Collapsed ancestors` 译作「折叠的中间层级」，而不是字面的「折叠的祖先」。改词条时请沿用这套规则，别直接机翻。

## Demo 的两种形态

- **定制 demo**：`assets/demos*.js` 里手写，能真实交互（切标签、开手风琴、弹 Toast、拖对比条、切换开关、拖动滑块……）。
- **示意图兜底**：没有定制 demo 的词条，按 `kind` 用解剖部件名生成一张线框示意，保证卡片不空、信息不假。

### 复刻层级（重要）

这个项目的 demo **不是**从原站搬的，是照着「解剖部件名 + 中文释义」重画的。复刻分三层，目前只对齐了第一层：

| 层 | 内容 | 现状 | 目标 |
| --- | --- | --- | --- |
| **信息层** | 词条、术语、API、部件划分 | 已对齐（101/101） | 保持 |
| **结构层** | demo 由几个部件、标几个号、相对位置 | 靠名字猜 | 对齐**部件数量与编号**，视觉仍用自有设计语言 |
| **实现层** | DOM 结构、CSS 数值、时序曲线 | 全原创 | **只对动效类照抄数值**（曲线就是内容，不搬就是错的） |

判定依据不是感觉，用 `tools/demo-audit.mjs` 量出来：

```bash
node tools/demo-audit.mjs              # 走缓存，缺的才抓；结果写 tools/demo-drift.{json,md}
node tools/demo-audit.mjs --refresh    # 全部重抓
node tools/demo-audit.mjs --only web/spring
```

每个词条落进五档之一：

| 判定 | 含义 | 处理 |
| --- | --- | --- |
| `content-drift` | 中文条目的部件数 ≠ `_ref.json` 解剖条目数 | 先修内容 |
| `motion-drift` A | 词条讲的就是时间轴，原站有真实曲线而我们没有 | 必修：照抄数值 |
| `motion-drift` B | 只有 hover / 进场这类微过渡 | 待判断 |
| `structure-drift` | demo 里标了不存在的解剖编号（点了没去处） | 必修 |
| `shape-gap` | 元素量差 3 倍以上 | 只记录，不追像素 |

`_ref.json` 没有 `demo` 字段，现在靠 `slug.split('/')[1]` 猜渲染器；加词条时若出现跨平台同名（如 `web/window` 与 `macos/window`），需要先补字段。

### 动效真值（A 档怎么做）

动效类词条的曲线**不手写**，从上游抽：

```bash
node tools/extract-motion.mjs          # 走 .cache，缺的才抓；--refresh 全部重抓
```

产出两个文件（都提交进库）：

- `assets/motion.css` —— `:root` 里的 `--motion-spring-curve`、`--motion-ease-out-duration` 等变量 + 上游原样的 6 个命名 keyframes（`marquee-scroll` / `ntui-typing` / `caret-blink` / `shimmer-sweep` / `dock-bounce` / `ntui-ping`）。它由 `index.html` 在 `style.css` 之前引用，**别手改**。
- `data/motion.json` —— 同上数值 + 来源 URL，供查证。

demo 侧只写几何和结构，曲线一律用 `var(--motion-*)`：

```css
.dm-dot.spring { animation: dmSpring 2600ms var(--motion-spring-curve) infinite; }
```

这样上游调了刚度/时长，重跑一次脚本就同步，不用改 demo。目前接上的：spring（双轨对照）、easing（三条曲线同比 1200ms）、marquee（14s linear + 精确复制两段）、聊天打字点、状态点 ping、骨架屏 shimmer。

## QA

```bash
# 起一个带调试端口的 Chrome
chrome --headless=new --remote-debugging-port=9222 --user-data-dir=.chrome-cdp about:blank

python -m http.server 8765 &
node tools/qa-test.mjs      # 交互冒烟 + 全路由巡检
node tools/qa-shot.mjs "http://127.0.0.1:8765/index.html" shot.png 390 844   # 移动端截图
node tools/qa-shot.mjs "http://127.0.0.1:8765/index.html" dark.png 1440 1000 dark
```

## 来源与声明

原站 [namethatui.com](https://namethatui.com/) 由 Fowl Labs 制作。本项目是非官方中文复刻，用于学习与检索：

- 词条结构、英文术语、API 名称与代码符号来自原站；
- 中文释义、口语描述、Prompt / Debug Prompt 按中文使用习惯重写；
- 未包含原站的广告位、样式图鉴（Name That Vibe）与 Guides 栏目。

如果你要把它对外发布，请先确认与原站的授权关系。
