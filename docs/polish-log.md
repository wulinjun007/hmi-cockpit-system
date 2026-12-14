# 五轮去 AI 味与工程打磨日志（5-Pass Anti-AI-Slop Polish Log）

## Pass 1 · 人类编辑腔、领域约束与自动化门禁
- 参照 GitHub 高星去 AI 味规范（`pbakaus/impeccable`、`Nutlope/hallmark`、`nextlevelbuilder/ui-ux-pro-max-skill`、`dickwu/apple-design-skill`），编写 `scripts/anti-slop-audit.mjs`：严禁默认靛蓝/紫渐变、装饰性 Emoji、中英文 SaaS 空话、`animate-pulse`/`animate-bounce`、无 `alt` 图片、缺少 `prefers-reduced-motion` 与缺少 `tabular-nums`。
- 全站所有交互断言均锚定一手工程事实：NHTSA 2.0s/12.0s 视线离路阈值、SQLite Checkpointer 2.33ms/12,288B 实测快照、2026-12-14 `gh api` 仓库实时元数据及飞书 23 节点原文。
- `npm run audit:slop` 扫描 22 个源文件取得 `100/100 [PASS]`，`npm run lint` 取得 `0 errors / 0 warnings`。

## Pass 2 · 车规实拍影像、官方 UI 截图与轻量化视频重构
- 从 Wikimedia Commons 拉取 7 张 CC 实拍图（Mercedes EQS MBUX、Tesla Model 3 中控、BMW i3 信息屏、Porsche Taycan 曲面座舱、前风挡 HUD、Waymo 智驾感知车、城市 EV 充电桩）+ 本地归档数字座舱实拍，全部人工读图核验真伪后转码为本地 WebP。
- 从 GitHub 官方仓库提取 5 张真实工作台 UI 截图（Dify、n8n、OpenHands、Cherry Studio、DeerFlow）转码本地 WebP；其余仓库明确标注 `机制示意` 并绘制中文 SVG 架构流程图。
- 修复 `ffmpeg zoompan` 初版未截断导致 77MB 膨胀的问题，重构为 3 段 `1280×720` H.264 MP4（`565K` + `635K` + `263K`，总计 1.46MB）。

## Pass 3 · 黑曜石夜昼双光学主题与 Apple 物理动效
- 打破纯白模板限制，默认采用车载黑曜石暗夜视效（`#090B0E` / `#11151B` + 功能语义色 `#0A84FF` / `#30D158` / `#FF9F0A` / `#FF453A`），并在顶栏提供实时「日间巡航 / 夜间座舱」光学模式切换。
- 接入 `MotionConfig reducedMotion="user"` 与 `@media (prefers-reduced-motion: reduce)`，弹簧曲线标定为 `stiffness: 260, damping: 28`。
- 为三分支状态机（正常执行 / 模型超时 / 人工退回）补齐节点点击跳转、播放/暂停与键盘 `ArrowLeft` / `ArrowRight` 步进控制。

## Pass 4 · 真实 Chrome 双视口（1440px / 390px）与飞书同步审计
- 启动 Chrome 代理同步巡检用户已打开的飞书页（`主业：HMI-设计知识库`，含 361 个 block、14 个一级章节、9 张内嵌 Canvas 表格及 23 个子节点）与已上线站 `https://wulinjun007.github.io/hmi-cockpit-system/`。
- **实机 QA 发现并修复 3 项具体问题**：
  1. **Mobile 390px 横向溢出（`scrollWidth: 503px`）**：根因是 `#expert-spec` 中原始飞书 URL 等宽段落未允许断词（`scrollWidth: 466px`），为该 `<p>` 补充 `break-all` 彻底消除移动端 113px 黑边溢出；
  2. **Desktop 1440px 工作台 SVG 容器微溢出（12px）**：将 `WorkbenchFlowSvg` 的 `min-w-[540px]` 调整为 `min-w-[480px] lg:min-w-0`，桌面端无横向滚动条且保持双端 `overlapCount=0 / clippedCount=0`；
  3. **飞书原表窄栏截断补全**：Chrome 巡检发现飞书内置表格 `ezjNPX`（HMI vs 普通 App UI）和 `0DaGfp`（六类屏幕）在 344px 画布第 3 列存在文字截断；已通过 `lark-cli sheets +csv-get` 拉取完整全量单元格并同步至 `#architecture` 双表格面板；
  4. **消除根域 `/favicon.ico` 404**：为 `index.html` 补充内联座舱仪表 SVG favicon，消除控制台最后 1 条 404 报错。

## Pass 5 · 门禁终检、双轨重构与线上复核
- 重新执行 `npm run audit:slop`（`100/100 [PASS]`）、`npm run lint`（`0 errors / 0 warnings`）、`npm run build`（`dist/`）与 `npm run build:standalone`（`dist-standalone/index.html`），重新部署 `main` 与 `gh-pages` 并在真实 Chrome 中完成二次零误差复检。
