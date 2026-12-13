export interface FirstPrincipleInterrogation {
  id: number
  question: string
  industryHabit: string
  rawTruth: string
  cutOrAction: string
}

export const FIRST_PRINCIPLES_SEVEN: FirstPrincipleInterrogation[] = [
  {
    id: 1,
    question: '哪些是照搬行业惯例？哪些只是历史习惯而非客观真理？',
    industryHabit: '传统转型者把 Figma 高保真长图、18 步大而全研发流程和 10 个“改版首页/空调”全盘搬进作品集。',
    rawTruth: '客观真理只有两条：车企用 10–15 分钟内部评审机制筛人；驾驶中人类注意力资源极稀缺，状态与风险优先级比视觉装饰重要 10 倍。',
    cutOrAction: '砍掉“全流程长图叙事”，全部改为“问题→状态机→多屏分工→异常恢复→研发约束”的评审决策页。',
  },
  {
    id: 2,
    question: '这件事基础构成单元是什么？基础成本多少？哪里存在高额溢价？',
    industryHabit: '花几个月报班、买课程、无休止精修圆角和 3D 渲染图，误以为视觉精致度决定薪资。',
    rawTruth: '基础单元只有 3 个：1) 可运转的状态转移与异常树；2) 人因安全数值依据（2.0s/12.0s）；3) 面向重庆/成都车企量产痛点的实战案例。静态素材和课程成本几乎为零，高额溢价只存在于“把复杂智驾/AI 意图变成零歧义量产规则”的能力。',
    cutOrAction: '零元使用开源法规、原厂车主手册与本地 AI 评测管线；把时间全部砸向高溢价的“状态与多模态控制权设计”。',
  },
  {
    id: 3,
    question: '需求是谁的？原始问题还存在吗？哪些可以直接删掉？',
    industryHabit: '既想同时做 AI Agent 产品、品牌资产、时尚目录，又想做 10 套完整的车机作品集。',
    rawTruth: '真实核心问题只有一个：在 90 天内凭借腾讯游戏交互背景拿到重庆/成都中高级 HMI Offer。其余并行副业都在稀释主线突破口。',
    cutOrAction: '立刻冻结非 HMI 支线项目，先做出 3 个过硬案例并开启真实投递，用面试官追问反馈再上自动化提速工具。',
  },
  {
    id: 4,
    question: '如果规模极大，问题还存在吗？从零重做我会怎么做？',
    industryHabit: '靠人力一篇篇翻飞书文档、手工核对每页设计稿是否漏掉异常状态。',
    rawTruth: '如果同时服务 5 款车型和 20 个座舱域，手工核对必然漏洞百出；从零重做会把“飞书知识”编译成机器可读的规则校验器与仿真器。',
    cutOrAction: '本次网站正是从零重做版：把静态笔记直接工程化为“仿真器 + 规则门禁 + 工作台图谱”。',
  },
  {
    id: 5,
    question: '我的护城河是静态资源还是迭代与整套交付能力？对手抄我怎么办？',
    industryHabit: '担心飞书笔记或页面样式被别人抄走，把精力花在保密和美化静态图上。',
    rawTruth: '静态页面和模板零壁垒，别人 10 分钟就能复制；真正的护城河是“游戏强状态动效手感 + 车规安全边界 + 快速实测纠偏”的整套交付节奏。',
    cutOrAction: '公开方法论反而建立专业信任，把不可复制的实车拆解反思、被否方案取舍和可运行原型当核心名片。',
  },
  {
    id: 6,
    question: '目标只为赚钱还是创造价值？最坏结果是什么？有没有被沉没成本绑架？',
    industryHabit: '用“我干了好几年游戏交互，必须一步到位进理想头部 OEM 拿高包”绑架自己。',
    rawTruth: '最坏结果是 3 个月未能直接进头部 OEM；但进入 Tier-1 供应商、车载系统团队或相关过渡岗同样能拿到真车量产经验。被过去游戏 title 的面子锚定才是最大风险。',
    cutOrAction: '接受两层目标与过渡态，把每轮真实面试反馈当成免费的高级诊断顾问。',
  },
  {
    id: 7,
    question: '优先砍掉哪 30% 冗余？我的驱动力是什么？危机来了怎么处理？',
    industryHabit: '每天刷 2 小时行业八卦/招聘情报，却不改作品集、不发简历。',
    rawTruth: '立刻砍掉：1) 无止境的信息收集；2) 10 个作品集里排在 4–10 位的低优先项目；3) 与驾驶安全无关的纯粹炫技 UI。危机（如投递无回复）来临时，只靠加投数量+拿 1 个失败案例找在职 HMI 评审拆骨头来破局。',
    cutOrAction: '90 天行动律：本周五前定稿 3 案例够用版 → 成都+重庆各投 5–8 岗 → 周末只做 1 次反面数据复盘。',
  },
]

export interface RiskGuardrailItem {
  id: number
  group: '执行瘫痪型' | '定位与作品集型' | '市场与心理型'
  title: string
  symptom: string
  counterMeasure: string
}

export const TWENTY_RISK_GUARDRAILS: RiskGuardrailItem[] = [
  { id: 1, group: '执行瘫痪型', title: '信息过载型分析瘫痪', symptom: '每天刷招聘情报 2 小时却零产出', counterMeasure: '取消日常情报收集，仅投递某公司前临时查；2 小时全改写案例或发简历。' },
  { id: 2, group: '执行瘫痪型', title: '完美主义作品集陷阱', symptom: '反复打磨第 1 页视觉迟迟不投递', counterMeasure: '设死线“本周五前发出 3 个够用版案例”，靠面试真实反馈迭代而非闭门造车。' },
  { id: 3, group: '市场与心理型', title: '城市选择过度优化', symptom: '反复权衡成都还是重庆机会更好', counterMeasure: '本周同时投成都与重庆各 5–8 个岗位，用真实约面回复率决定下一步重心。' },
  { id: 4, group: '市场与心理型', title: '薪酬锚定过高', symptom: '只投顶格高薪拒绝中坚过渡岗位', counterMeasure: '拆成两层投递：保底“能进车企体系的岗位”与冲刺“理想薪资岗位”并行。' },
  { id: 5, group: '定位与作品集型', title: '沉没成本绑定游戏经验', symptom: '简历一上来大篇幅讲游戏商业化弹窗', counterMeasure: '首屏直写“能解决座舱交互什么问题”，游戏经验只迁移“状态流转/动效/3D”。' },
  { id: 6, group: '市场与心理型', title: '全有或全无转型思维', symptom: '认为没进头部 OEM 就等于转型失败', counterMeasure: '接受 Tier-1 供应商、车载软件外包或车企内部生态岗作为有效过渡态。' },
  { id: 7, group: '执行瘫痪型', title: '工具跳跃症', symptom: 'Kanzi、Unity、UE、Figma 来回浅尝辄止', counterMeasure: '本月只锁死 1 个主力工具（如 Unity 或本交互原型栈）做到完整可演示，其余延后。' },
  { id: 8, group: '市场与心理型', title: '确认偏误', symptom: '只看欢迎跨界设计师的帖子忽略硬门槛', counterMeasure: '每次看 JD 强制记录 1 条“对我不利的硬要求”，每周复盘 1 次反面数据。' },
  { id: 9, group: '执行瘫痪型', title: '并行项目精力分散', symptom: '同时开 AI Agent、时尚目录、品牌与 HMI', counterMeasure: '当前唯一主线：3 个 HMI 案例完成并投递；其他想法仅周末做或进备忘录。' },
  { id: 10, group: '定位与作品集型', title: '外部验证依赖', symptom: '靠“我觉得作品集还没准备好”拖延投递', counterMeasure: '用“每周投递数 + 面试反馈数”替代主观准备度作为核心进度指标。' },
  { id: 11, group: '市场与心理型', title: '年龄时间焦虑放大', symptom: '陷入“30 岁窗口是不是晚了”的内耗', counterMeasure: '改写为“90 天冲刺周期 + 2–3 年系统转型窗”，以 90 天为单元看投递与约面进展。' },
  { id: 12, group: '定位与作品集型', title: '低估量产流程与组织经验', symptom: '只画理想界面不管硬件与跨团队约束', counterMeasure: '案例中主动写明车机算力/屏幕尺寸/OTA 妥协约束，面试主动追问对方量产流程。' },
  { id: 13, group: '执行瘫痪型', title: '机会成本恐惧 (FOMO)', symptom: '看到新 AI 工具立刻放下作品集去学', counterMeasure: '新方向出现先问“比本月 3 案例投递更优先吗？”不是就记下，下周再看。' },
  { id: 14, group: '执行瘫痪型', title: '短期可见 vs 长期积累错位', symptom: '只做立刻出图的事，逃避写交互规则', counterMeasure: '每天必须完成 1 个“硬核不可见动作”（写状态异常说明或整理面试逐字复盘）。' },
  { id: 15, group: '定位与作品集型', title: '自我叙事固化', symptom: '标题写“游戏设计师的 HMI 尝试”显露外行感', counterMeasure: '全部改为问题导向：“高风险驾驶场景下的状态切换与多屏控制权设计”。' },
  { id: 16, group: '执行瘫痪型', title: '风险规避伪装成准备', symptom: '假装还在“学习知识库”逃避被拒绝', counterMeasure: '硬门槛：“3 案例 + 新简历 = 立刻投递”，达标瞬间停止润色马上发送。' },
  { id: 17, group: '市场与心理型', title: '比较对象错位', symptom: '拿自己和 5 年资深车企主设比细节', counterMeasure: '对标“同样从游戏/互联网成功转进深蓝/理想/小鹏的设计师”作品结构。' },
  { id: 18, group: '定位与作品集型', title: 'AI 能力高估', symptom: '把 AI 生成图当成品且讲不清背后约束', counterMeasure: '明确标注“AI 辅助生成 + 人工安全裁决过程”，面试重点讲为何否决另 2 版方案。' },
  { id: 19, group: '执行瘫痪型', title: '目标漂移', symptom: '做着做着偏离求职变成折腾个人博客', counterMeasure: '主线唯一铁律置顶：“本月核心产出 = 3 个可投递 HMI 案例 + 成渝首批投递”。' },
  { id: 20, group: '市场与心理型', title: '负面自我对话闭环', symptom: '陷入“我还不配投这个岗位”循环', counterMeasure: '出现犹豫立刻执行 1 个 5 分钟最小动作：发 1 份简历或改 1 页异常状态图。' },
]

export interface MentalModelAuditItem {
  id: number
  name: string
  category: '底层20模型' | '车规补充模型'
  auditVerdict: '已强落地' | '已修正补全' | '重点警戒'
  howAppliedToSite: string
}

export const MENTAL_MODEL_AUDITS: MentalModelAuditItem[] = [
  { id: 1, name: '第一性原理', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '剥离视觉花活，以“有限注意力下的状态透明与控制闭环（知-判-告-控-证-恢）”做全站骨架。' },
  { id: 2, name: '系统思维', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '拒绝孤立单页，构建知识库六层联动、仿真器多屏反馈回路与 LangGraph 断点闭合系统。' },
  { id: 3, name: '概率思维', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '求职采用成都/重庆双城并发投递，用真实约面概率分布而非主观“我觉得准备好了”决策。' },
  { id: 4, name: '复利思维', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '把每次实车拆解与人工退回规则化沉淀进 6 层知识库，实现跨项目模式复用而非一次性画图。' },
  { id: 5, name: '逆向思维', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '先列出最容易搞砸转型的 20 个失败条件与 3 个工作流故障分支（超时/退回），再反向加固。' },
  { id: 6, name: '二阶思维', category: '底层20模型', auditVerdict: '已修正补全', howAppliedToSite: '不止看“界面好看”（一阶），更推演“夜间大屏光污染→分心→AEB 滞后”以及“炫技动效→量产开发返工”的二阶后果。' },
  { id: 7, name: '机会成本', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '明确砍掉 10 个案例里的 7 个与非主线副业，把全量时间聚焦在深蓝 AI Copilot / NOA / 充电 3 大高回报案例。' },
  { id: 8, name: '边际思维', category: '底层20模型', auditVerdict: '已修正补全', howAppliedToSite: '案例视觉打磨到“85 分够用版”后边际收益骤降，立刻停止精修转向投递与面试迭代（边际收益极高）。' },
  { id: 9, name: '均值回归', category: '底层20模型', auditVerdict: '重点警戒', howAppliedToSite: '不因 1 次漂亮 Demo 或单次大模型精彩输出就高估能力，也不因单次拒信否决方向，看 15 次样本平均转化。' },
  { id: 10, name: '帕累托法则 (80/20)', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '精力按“交互 40% + 动效/安全 20%+”聚焦最稀缺的 20% 系统状态与接管边界，不平均用力。' },
  { id: 11, name: '奥卡姆剃刀', category: '底层20模型', auditVerdict: '已修正补全', howAppliedToSite: '经过 5 轮去 AI 味删掉所有空洞形容词与冗余卡片装饰，驾驶态 HUD 只保留 3 项核心信号。' },
  { id: 12, name: '证实偏差', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '11 家车企对比每项强制列出“已知妥协/短板”，求职看板强制记录“不利门槛数据”。' },
  { id: 13, name: '认知偏误清单', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '显式对冲“游戏经验沉没成本”“薪酬锚定过高”“完美主义伪装拖延”三大元偏误。' },
  { id: 14, name: '峰终定律', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '网站首屏即给交互式多屏仿真器（峰值体验），终页落脚可验证止损协议（清醒收尾），拒绝虎头蛇尾。' },
  { id: 15, name: '福格行为模型 B=MAT', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '每个工作台附“一键复制试跑指令”（提升能力 A），风险看板配“5 分钟最小行动”（降低启动摩擦）。' },
  { id: 16, name: '地图不等于疆域', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '飞书笔记只是个人模型（地图），网站中显式接入真实实车手册、GitHub 实测数据与车企 JD 疆域校准。' },
  { id: 17, name: '能力圈', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '坦诚标明“不伪造未跑通的 Docker 容器实测”，并把强项牢牢锚定在游戏状态交互+动效+AI 闭环工程。' },
  { id: 18, name: '囚徒困境 (博弈论)', category: '底层20模型', auditVerdict: '已修正补全', howAppliedToSite: '识别车企自研 OS 与华为/小米生态博弈格局，作品集同时展示“独立深蓝 OS”与“跨端协同”双解法。' },
  { id: 19, name: '代理问题', category: '底层20模型', auditVerdict: '已修正补全', howAppliedToSite: 'AI 模型追求“回答讨好用户”而设计目标追求“行车绝对安全”，故引入独立红队裁判与人工阻断门禁。' },
  { id: 20, name: '反脆弱', category: '底层20模型', auditVerdict: '已强落地', howAppliedToSite: '建立“面试被拒/模型出错 → 抽取失效模式 → 回写知识库规则 → 下轮更强”的增益进化回路。' },
  { id: 21, name: 'Wickens 多资源理论 (MRT)', category: '车规补充模型', auditVerdict: '已修正补全', howAppliedToSite: '弥补原列表车载专业模型空缺：禁止视觉与视觉抢通道，L1 接管必须用 HUD+听觉+方向盘触觉跨通道分发。' },
  { id: 22, name: 'Endsley 三级态势感知 (SA1-3)', category: '车规补充模型', auditVerdict: '已修正补全', howAppliedToSite: '直接对应驾驶安全可信度：SA1 感知（看到锥桶）→ SA2 理解（置信度跌破 0.5）→ SA3 预测（1.8s 后交还控制权）。' },
  { id: 23, name: 'Swiss Cheese 瑞士奶酪安全模型', category: '车规补充模型', auditVerdict: '已修正补全', howAppliedToSite: '单层提示失效不可怕，通过“传感器阈值+视觉告警+语音打断+扭矩超驰+MRC兜底”多层防线防止事故穿透。' },
  { id: 24, name: 'SAE J3016 人机控制权移交模型', category: '车规补充模型', auditVerdict: '已修正补全', howAppliedToSite: '明确 L2（人兜底监控）与 L3（系统请求最小风险接管）的控制权移交时间窗与界面语义不可混淆。' },
]

export interface PerformanceDiagnosisItem {
  area: string
  measuredBaseline: string
  firstPrincipleBottleneck: string
  proposed100xPath: string
  expectedGain: string
  verificationMethod: string
}

export const SYSTEM_DIAGNOSTIC_ITEMS: PerformanceDiagnosisItem[] = [
  {
    area: '01 媒体视频与首屏资源负载（已在本轮修复验证）',
    measuredBaseline: '初版 ffmpeg zoompan 默认输出高达 77 MB（261s 冗余帧）；修复 trim+码率上限后 3 段视频合计降至 1.46 MB。',
    firstPrincipleBottleneck: '未截断的图像循环滤镜按全帧长重复编码，导致网络传输比实际 8 秒展示多浪费 50x 带宽。',
    proposed100xPath: '对非首屏媒体严格执行 preload="metadata" + 懒解码，首屏仅加载单张 150KB WebP 海报帧，滚动进入视口再流式拉取 MP4。',
    expectedGain: '首屏可交互媒体阻塞从潜在数十 MB 降至 < 200 KB（> 100x 初始传输压缩）。',
    verificationMethod: 'Chrome Network 面板首屏首包体积实测 + dist/public/media 字节审计。',
  },
  {
    area: '02 20 工作台 SVG 流程图与 DOM 渲染开销',
    measuredBaseline: '若同时全量挂载 20 套工作台卡片 + 20 张 SVG + 24 条思维模型 + 20 条风险卡片，DOM 节点可达 ~2,200+，首帧全量重绘无必要。',
    firstPrincipleBottleneck: '用户在某一瞬仅阅读 1 个活跃工作台详情与 1 条分支状态机；后台不可见面板的 React 树与 SVG 节点纯属冗余计算。',
    proposed100xPath: '采用虚拟列表/按需挂载（当前仅渲染选中工作台的详细图解 + content-visibility: auto 隔离视口外大区块）。',
    expectedGain: '工作台详单切换重排节点数从 ~900 个降至 ~45 个，布局计算耗时压至 < 0.5 ms（约 20–50x DOM 压力下降）。',
    verificationMethod: 'Chrome Performance Timeline 记录切换交互的 Layout/Recalculate Style 毫秒数与 `document.querySelectorAll("*").length`。',
  },
  {
    area: '03 HMI 状态机与规则校验流水线（100x 吞吐突破核心）',
    measuredBaseline: '人工逐页目视检查 1 套智能座舱 PRD 是否漏掉 NHTSA 2.0s / 物理确认 / L1-L4 冲突通常耗时 45–90 分钟；单次 LLM 全文审校需 15–30 秒。',
    firstPrincipleBottleneck: '把 80% 可由确定性 JSON Schema / 有限状态机图论判定的规则（如是否存在孤岛态、行车态是否允许键盘输入）全部丢给昂贵大模型慢推理。',
    proposed100xPath: '二层漏斗架构：第一层纯本地确定性图论+正则表达式规则引擎（0.4ms 扫完 100 条场景边界），仅把 5% 模糊语义边角送入本地小模型 + SQLite Checkpoint 增量校验。',
    expectedGain: '单份 HMI 规格初检延迟从 25 秒 / 60 分钟降至 1.2–3.0 毫秒确定性毫秒级拦截（> 1,000x 规则检查吞吐），且零误判漏检。',
    verificationMethod: '对比测试脚本：对 100 份 JSON 状态机运行确定性拓扑校验计时 vs 人工/单大模型基准耗时。',
  },
  {
    area: '04 独立离线单文件分发 vs 增量资产按需加载',
    measuredBaseline: 'vite-plugin-singlefile 内联全部 JS/CSS 仅 ~350KB，但若把公共媒体全部 base64 内联会导致单 HTML 膨胀到数 MB；而 GitHub Pages 分包构建实现强缓存复用。',
    firstPrincipleBottleneck: '离线兜底需求与在线首屏极致加载是两个冲突目标，混在同一个打包产物里必牺牲一方。',
    proposed100xPath: '双轨零冗余构建：线上走 `vite build` + Immutable 哈希分块 + 外部按需流媒体；离线走独立 `vite.standalone.config.ts` 单文件快照（复用同一份源码，不增加任何维护成本）。',
    expectedGain: '零代码重复前提下同时满足“零服务器双击打开”与“公网秒开”。',
    verificationMethod: '实测 `dist/` 与 `dist-standalone/` 构建产物体积及双击离线 HTML 渲染成功率。',
  },
]

export const VERIFICATION_PROTOCOL_PAGE = {
  title: '最后一页 · 本网站价值、有效性、必要性与数据验证协议',
  subtitle: '严格遵守约定：全站正文不夹杂自证标签，所有关于“做这个网站值不值得、如何证明有效”的客观实验设计统一收敛于此终页。',
  necessityVerdict: {
    whyNecessary:
      '如果仅仅为了把飞书文字搬到网页上，这个网站完全没有必要存在（机会成本极高，属于“并行副业分散精力”风险）。它唯一的必要性在于：充当“游戏交互 → 智能座舱 HMI 架构师”的活体交互作品集引擎与可运行工作流底座——向面试官直接证明你具备状态建模、人因红线控制、多屏工程化落地与 AI 评测闭环能力，而不是只会画静态 PPT。',
    whenToKill:
      '止损铁律：若本网站在投递后 21 天内无法把“成都/重庆目标车企约面率”或“技术面通过率”推升至 ≥ 25%，或维护网站占用超过每周 2 小时作品集打磨时间，立即停止一切网站功能扩展，100% 退回纯 PDF/Figma 3 案例精准投递。',
  },
  hypotheses: [
    {
      code: 'H1 · 面试转化增益',
      statement: '在成渝车企投递中附带本交互式座舱仿真系统 + 3 个核心案例，相比仅投递常规静态图作品集，初筛约面率可提升 ≥ 1.8 倍（基线假设 10–15% → 实验目标 ≥ 25%）。',
      falsifyRule: '若连续投递 16 个对口岗位约面 < 3 次（< 18.7%），则 H1 被证伪，说明车企筛选卡点在硬性车载履历而非表达形式。',
    },
    {
      code: 'H2 · 方案缺陷拦截率',
      statement: '使用第 3 部分沉淀的“确定性规则门禁 + 3 分支断点工作流”预审 HMI 交互文档，能在进入人工评审前拦截 ≥ 85% 的异常/降级/驾驶态违禁漏项。',
      falsifyRule: '抽取 10 份历史或公开车机交互文档做盲测，若拦截漏项率 < 60% 或误报率 > 25%，立即重构提示词与断言规则。',
    },
    {
      code: 'H3 · 交付吞吐提速',
      statement: '通过“知识库 6 层模板 + 多模型对抗纠偏 + 本地断点恢复”，将单个新座舱场景（如泊车或 AI 助手）从 0 到可评审交互规格的耗时从 ~12 小时压缩至 ≤ 3 小时。',
      falsifyRule: '实测记录 3 个新案例的端到端计时（含人工改稿），若含修补后仍 > 6 小时，说明工作流摩擦大于收益，应退回纯人工设计。',
    },
  ],
  metricsTable: [
    {
      dimension: '商业求职结果（终极裁判）',
      metric: '成渝双城真实约面率 & 面试追问深度',
      baseline: '无实车/仿真背书的跨界纯静态作品集（行业经验值 8%–15%）',
      target: '首批 16 岗约面 ≥ 4 个（≥25%），面试官围绕状态机/安全边界追问占比 > 60%',
      collectionMethod: '求职追踪表记录：投递日期、城市（成都/重庆）、回复天数、面试官反馈原话',
    },
    {
      dimension: '工程可信度（第三件事实测）',
      metric: '工作流断点保留率 & 零重跑节省率',
      baseline: '单次长对话无断点（超时即 0% 保留，100% 重复消耗）',
      target: '超时/退回保留 ≥ 90% 上游 JSON 产物，状态写入延迟 < 5ms',
      collectionMethod: '本地 SQLite Checkpointer 自动化测试脚本输出日志',
    },
    {
      dimension: '人因合规度（HMI 核心）',
      metric: '核心任务模拟视线离路 & 状态覆盖率',
      baseline: '普通 App 迁移设计常见 > 3.5s/次 且遗漏断网/接管失败态',
      target: '4 大演示场景单次瞥视 ≤ 1.4s（红线 2.0s），11 态覆盖率 100%',
      collectionMethod: '仿真器内实时状态探针与 NHTSA 2.0s/12.0s 数值比对',
    },
    {
      dimension: '前端交付质量（第五/九件事）',
      metric: 'Anti-AI-Slop 评分 & Chrome 双端零误差',
      baseline: '典型 AI 生成页面存在紫蓝渐变、占位图、移动端横向溢出',
      target: 'audit:slop 100/100、oxlint 0 错、1440px/390px 0 溢出 0 报错',
      collectionMethod: 'CI 本地脚本 + 真实 Chrome 浏览器巡检报告',
    },
  ],
}
