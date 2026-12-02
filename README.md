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
data/terms-1..7.js      生成的词条数据（window.NTUI_TERMS）
content/
  chunk-1..7.json       中文词条源文件（**改内容改这里**）
  _ref.json             结构参考：slug / api / 代码名称 / 解剖部件代码 / 相关词条
build.py                合并 content/*.json + _ref.json → data/terms-*.js
tools/qa-shot.mjs       用 CDP 精确设定视口截图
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

## 上游更新监控

namethatui.com 会持续新增词条。仓库里有一个每天运行的 workflow（`.github/workflows/upstream-watch.yml`）来盯这件事：

- **数据源**：上游的 `sitemap.xml`（全量 URL，含词条/对比页/风格图鉴）和 `feed.xml`（RSS，新词条带日期与英文描述）。
- **比对基准**：`tools/upstream-snapshot.json`（已提交的基线，101 词条 + 39 个非词条页面）。
- **抓取**：上游对云主机 IP 会返回 403（Cloudflare），脚本直连失败会自动改走 `r.jina.ai` 代理；workflow 里设 `UPSTREAM_FORCE_PROXY=1` 直接走代理。
- **触发条件**：新增词条、上游移除、RSS 标题变化、非词条新页面。每天 09:17（北京时间）跑一次，也可在 Actions 页手动 `workflow_dispatch`。
- **通知**：
  1. 在仓库里建（或复用）一个 `upstream` 标签的 issue，把报告作为评论追加，并 `@` 仓库所有者 —— **不需要任何配置，GitHub 会把 issue 通知发到邮箱**；
  2. 可选：配置 Resend 后直接发邮件（见下）。
- **报告内容**：新增词条的英文标题、API、解剖部件、代码名称对照，以及一段可直接粘贴进 `content/chunk-*.json` 的 JSON 骨架，省掉手工抓资料。
- **跑完会自动**把新快照提交回 main（`[skip ci]`），所以同一条新增只会报告一次。

本地手动跑：

```bash
node tools/upstream-watch.mjs                      # 只检查
node tools/upstream-watch.mjs --update             # 检查并推进基线
node tools/upstream-watch.mjs --markdown r.md      # 顺便产出报告
# 退出码：0 无变化 / 2 有变化 / 3 抓取失败
```

### 想收邮件

1. 注册 [Resend](https://resend.com)（免费额度每天 100 封），拿一个 API key；
2. 在仓库 Settings → Secrets and variables → Actions 里加三个 secret：
   - `RESEND_API_KEY`
   - `MAIL_TO`（多个用逗号分隔）
   - `MAIL_FROM`（没验证域名时用 `NameThatUI Watch <onboarding@resend.dev>`，此时只能发给注册邮箱；验证自有域名后随便填）
3. 没有这三个 secret 时，邮件步骤会安静跳过，issue 照常创建。

### 最省事的订阅方式

不想依赖 Actions 的话，任何 RSS 阅读器订阅 <https://namethatui.com/feed.xml> 即可，新词条会直接出现在阅读器里。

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
