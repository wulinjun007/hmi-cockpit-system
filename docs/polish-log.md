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

## Pass 4 · 响应式布局审计与媒体资产全链路修复
- 核查所有 14 项 `src/` 引用媒体均存在于 `public/media/`（0 缺失），并将 `adas-lidar-vehicle.webp` 与 `ev-charging-bay.webp` 补入仿真器双图参照卡。
- 为 `ExpertTeardownSection` 12 列网格子项补齐 `min-w-0`，为 `WorkbenchShowcaseSection` 排名表设置 `min-w-[460px]` 横向滚动容器并将中文 SVG 节点宽度由 `148` 扩至 `156`，消除小屏文字挤压与溢出隐患。
- 注：本轮调用 `browser` 子代理连接 Chrome DevTools 时因浏览器远程调试授权弹窗等待超时（`Allow remote debugging?`），待用户在 Chrome 点击允许后即可执行实时双视口截图与交互复核。

## Pass 5 · 门禁终检、双轨构建与 GitHub Pages 发布
- 重新执行 `npm run audit:slop`（`100/100 [PASS]`）、`npm run lint`（`0 errors / 0 warnings`）、`npm run build`（`dist/`）与 `npm run build:standalone`（`dist-standalone/index.html` 单文件快照）。
- 推送独立 Git 仓库至 `wulinjun007/hmi-cockpit-system`（`main` 与 `gh-pages` 分支）并启用 GitHub Pages 公网访问。
