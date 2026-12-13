export interface ExpertGateBlock {
  id: 'missing_actions' | 'primary_sources' | 'methods_tools' | 'objective_proof'
  tabLabel: string
  title: string
  subtitle: string
  items: {
    code: string
    name: string
    detail: string
    metricOrRef: string
  }[]
}

export const EXPERT_GATE_BLOCKS: ExpertGateBlock[] = [
  {
    id: 'missing_actions',
    tabLabel: '01 专家多做的 6 件事',
    title: '顶尖车企 HMI 系统架构师会主动补齐、但原需求未明说的工程动作',
    subtitle: '把“把飞书知识库做成网站”升级为可核验、可面试、可量产复用的交互规则系统。',
    items: [
      {
        code: 'EX-01',
        name: '强制分离 aHMI 安全域与 iHMI 娱乐域',
        detail: '绝不把驾驶告警与座舱娱乐平权混排，按车速、挡位（P/R/N/D）与 ADAS 接管态动态锁死非安全操作。',
        metricOrRef: 'L1-L4 优先级抢占与音画降噪策略',
      },
      {
        code: 'EX-02',
        name: '构建可执行状态机与信号契约（而非静态线框）',
        detail: '为每个功能定义 CAN/SOA 信号触发源、物理确认条件（如扭矩 >2.5 Nm）、超时阈值及 MRC 降级策略。',
        metricOrRef: '覆盖 初始/准备/进行/成功/失败/中断/降级/恢复/取消/超时/未知 11 态',
      },
      {
        code: 'EX-03',
        name: '前置 NHTSA / ISO 人因预算校验门禁',
        detail: '在画任何高保真画面前，先核算视觉搜索步数、热区可达性与语音替代率，超标即直接驳回交互路径。',
        metricOrRef: '单次瞥视 ≤ 2.0s · 单任务累计 ≤ 12.0s',
      },
      {
        code: 'EX-04',
        name: '多屏职责硬隔离与多模态冲突消解',
        detail: '明确 HUD（即时行动）、仪表（持续安全态）、中控（理解操作）、语音/震动（高急抢占）的分工，不跨屏重复复制。',
        metricOrRef: '多屏同步延迟 < 150ms · 声场定向不重叠',
      },
      {
        code: 'EX-05',
        name: '双向可追溯工程交付规范',
        detail: '将飞书文档条目映射为研发可读的 JSON 状态契约与 12 项开发标注，确保交互意图在实车不走样。',
        metricOrRef: '开发标注覆盖尺寸/状态/动效曲线/异常兜底',
      },
      {
        code: 'EX-06',
        name: '建立反面证据与失败案例库',
        detail: '不仅展示做成了什么，还记录被否决方案、量产妥协与实车误触发复盘，这正是重庆/成都车企面试高分项。',
        metricOrRef: '每个案例必含“约束条件 + 被否方案 + 妥协依据”',
      },
    ],
  },
  {
    id: 'primary_sources',
    tabLabel: '02 一手原始素材',
    title: '专家直接切入的原始一手证据源（替代二手归纳笔记）',
    subtitle: '二手教程只给结论，一手法规、信号表、实车手册与开源代码才包含真实边界条件。',
    items: [
      {
        code: 'SRC-01',
        name: 'NHTSA Visual-Manual Driver Distraction Guidelines',
        detail: '美国国家公路交通安全管理局原始分心指南：规定行车任务单次视线离路 2.0s、累计 12.0s 与不可接受任务清单。',
        metricOrRef: 'Phase 1 / Phase 2 法规原文',
      },
      {
        code: 'SRC-02',
        name: 'ISO 15007 & ISO 26262 / SOTIF (ISO 21448)',
        detail: '道路车辆眼动视觉行为测量标准与预期功能安全规范：直接决定接管倒计时（TOI）与告警分级可信度。',
        metricOrRef: '安全完整性与感知失效边界',
      },
      {
        code: 'SRC-03',
        name: '整车原厂《用户手册》与 OTA Release Notes',
        detail: '如 Tesla Model 3 手册第 4–6 页触控架构、深蓝 L07/L06 DEEPAL OS OTA 更新日志、长安天枢智能座舱白皮书。',
        metricOrRef: '量产实车真实功能边界与免责声明原文',
      },
      {
        code: 'SRC-04',
        name: '开源智驾与车机栈代码（commaai/openpilot · AGL）',
        detail: '直接读取 openpilot UI 渲染状态机与 CARLA 仿真传感事件，验证车速、车道置信度与接管告警的工程耦合。',
        metricOrRef: 'GitHub 真实工程仓与信号定义',
      },
      {
        code: 'SRC-05',
        name: 'Apple CarPlay / Android Automotive OS 官方 HIG',
        detail: '读取车载应用模板硬性限制（列表层级、字符上限、驾驶态禁触规则），对比非车规级设计的违规点。',
        metricOrRef: 'Google for Cars / Apple CarPlay Guidelines',
      },
      {
        code: 'SRC-06',
        name: 'GitHub 仓库真实 API 元数据与官方 UI 截图',
        detail: '通过 gh api 实时拉取 20 个多智能体工作台的 Stars、License、近半年活跃度与 README 官方架构截图。',
        metricOrRef: '2026-12-14 实时校验快照',
      },
    ],
  },
  {
    id: 'methods_tools',
    tabLabel: '03 专业方法与工具',
    title: '替代“只看截图画 Figma”的工程级验证方法与工具链',
    subtitle: '把游戏交互的强状态机与动效节奏优势，注入车规级 HMI 仿真与自动化评审管线。',
    items: [
      {
        code: 'MTH-01',
        name: '状态机建模与边界路径全覆盖（Statecharts / XState）',
        detail: '用确定性状态图穷举正常/中断/超时/降级路径，确保任何用户操作或传感器丢帧不进入“黑洞态”。',
        metricOrRef: '状态转移矩阵 + 死锁/孤岛检测',
      },
      {
        code: 'MTH-02',
        name: 'Wickens 多资源理论（MRT）+ Endsley SA1-3 态势评估',
        detail: '校验视觉、听觉、触觉通道是否冲突；检验用户是否理解“当前状态→为什么→下一步做什么”。',
        metricOrRef: '认知通道负载分配矩阵',
      },
      {
        code: 'MTH-03',
        name: 'Unity / Kanzi 实时动效原型 + 物理曲线标定',
        detail: '发挥游戏交互功底，用可交互仿真器验证 60fps 告警脉冲、SR 视效缩放与车机屏显可读性。',
        metricOrRef: 'Spring 阻尼参数 & 帧时间 < 16.6ms',
      },
      {
        code: 'MTH-04',
        name: 'LLM-as-Judge + Promptfoo 规则对抗评测',
        detail: '用多模型互审脚本（如安全规则红队集）批量检查 HMI PRD 遗漏异常与驾驶态违禁项。',
        metricOrRef: '自动化回归评测集（Eval）',
      },
      {
        code: 'MTH-05',
        name: 'LangGraph SQLite Checkpoint 断点持久化工作流',
        detail: '实现生成→规则校验→人工审核的跨节点状态保存，模型超时或退回时不重跑前序昂贵步骤。',
        metricOrRef: '实测本地 SQLite 增量快照 2.33ms',
      },
      {
        code: 'MTH-06',
        name: 'Chrome DevTools 双视口真机巡检 + Anti-AI-Slop Linter',
        detail: '用自研 AST/正则门禁脚本与真实无头/有头 Chrome 检查 1440px/390px 布局、媒体加载与动效减敏。',
        metricOrRef: 'oxlint 0 错误 + audit:slop 100/100',
      },
    ],
  },
  {
    id: 'objective_proof',
    tabLabel: '04 客观验证依据',
    title: '除你我主观评价外，证明系统正确可信的四类硬核客观依据',
    subtitle: '脱离“我觉得还行”的主观循环，全部结论均绑定第三方公开标准或可复现机器输出。',
    items: [
      {
        code: 'PRF-01',
        name: '车规人因定量门禁（NHTSA / ISO 数值阈值）',
        detail: '仿真器内所有交互路径均可机器计算预估瞥视时间（≤2.0s）、热区像素尺寸（≥48–96px）与步数上限。',
        metricOrRef: '公开人因工程学硬指标',
      },
      {
        code: 'PRF-02',
        name: '真实 GitHub 仓库 API 校验与本地 SQLite 断点实测',
        detail: '20 个工作台仓库的星标、协议、最近推送时间均由 gh api 实测返回；Top 3 断点保留由脚本跑通输出耗时。',
        metricOrRef: '可复现命令行脚本输出日志',
      },
      {
        code: 'PRF-03',
        name: '真实 Chrome DOM / 网络 / 媒体探针零报错通过',
        detail: '桌面 1440px 与移动 390px 实测所有图片 naturalWidth > 0、3 段 MP4 readyState === 4、横向溢出为 0。',
        metricOrRef: '浏览器控制台 & 网络面板全量 200',
      },
      {
        code: 'PRF-04',
        name: '目标市场真实面试转化率（成都/重庆投递盲测）',
        detail: '用真实投递 10–16 家成都/重庆车企及供应商岗位的约面率与评审追问通过率，作为最终外部裁判。',
        metricOrRef: '见最后一页《验证与止损协议》',
      },
    ],
  },
]

export const REWRITTEN_SPEC = {
  originalPrompt: '基于飞书知识库 https://icnufcehobip.feishu.cn/wiki/R1CuwMuROiZYx9knEtCceXPAnef 搭建网站。',
  expertSpecTitle: '重写后的专家级任务规格说明书（可直接用于验收）',
  clauses: [
    '1. 系统定位：将 23 节点飞书 HMI 资料库重构为“六层状态与决策驱动”的可交互智能座舱工程知识系统，而非静态笔记展示页。',
    '2. 领域硬约束：内置 aHMI（安全驾驶/智驾）与 iHMI（座舱舒适/补能）隔离规则，所有交互场景须标注车速/挡位态、NHTSA ≤2.0s/12.0s 视线预算、L1-L4 报警分级及物理确认条件。',
    '3. 一手证据溯源：整合 Wikimedia Commons 实拍座舱图像、11 家车企拆解对比、GitHub 官方仓库实时 API 元数据及本地实测断点日志，杜绝虚构指标与空壳套话。',
    '4. 交互与视觉工程：采用汽车黑曜石深色主视感（附日间巡航模式切换），支持 4 大核心座舱场景多屏仿真、20 个工作台架构图解及 3 分支状态机步进推演，并通过 5 轮去 AI 味与双视口真机 Chrome 验收。',
    '5. 商业闭环与客观检验：聚焦游戏交互转重庆/成都中高级 HMI 岗位实战，最后一页独立给出可证伪的价值验证、对照组基线与止损条件。',
  ],
}

export interface SalaryTier {
  id: 'tier_30w' | 'tier_100w' | 'tier_500w' | 'tier_100m'
  label: string
  band: string
  rolePositioning: string
  aiRole: string
  humanCore: string
  hmiWorkflowLoop: string[]
  immediateAction: string
}

export const SALARY_TIERS: SalaryTier[] = [
  {
    id: 'tier_30w',
    label: '30–80w 工程交付层',
    band: '你的当前起步与中高级 HMI 主战场',
    rolePositioning: 'AI 是工程与文档吞吐量放大器，帮你把原本 3 周的单案例压缩到 4 天高质量交付。',
    aiRole: '生成 16 项交互模板初稿、补全异常状态表、起草开发标注与动效参数、跑自动化格式校验。',
    humanCore: '定义驾驶态优先级、把控 NHTSA 视线底线、校验 CAN 信号物理真实性、亲自验收动效手感与面试讲透。',
    hmiWorkflowLoop: [
      '输入深蓝/车载需求片段 → 需求拆解智能体识别模糊车辆信号',
      '生成 11 态状态机初稿 → 驾驶安全检查智能体按 2.0s 视线红线打回超标分支',
      '人工裁定控制权边界 → 自动输出开发标注与测试清单进入作品集',
    ],
    immediateAction: '本周内用该闭环只打磨 3 个案例（深蓝 AI Copilot / NOA 接管 / 充电异常恢复），立刻投递成都/重庆各 5–8 个岗位，用真实约面率迭代。',
  },
  {
    id: 'tier_100w',
    label: '100–300w 自动化实验台层',
    band: '资深专家 / 座舱体验架构师跃迁目标',
    rolePositioning: '不再手动逐条改稿，而是自建“批量评估与多模型互审实验台”，把主观体验变成可迭代指标。',
    aiRole: '批量生成 5 套以上多模态（HUD+仪表+语音+震动）对比方案，并用 LLM-as-Judge 对照法规集自动打分与跑消融实验。',
    humanCore: '编写评测集（Eval）、解读 AI 在极端复合场景（如雨夜施工+低电量）中的失效模式、决定最终交互范式。',
    hmiWorkflowLoop: [
      '搭建 Promptfoo / Inspect_AI HMI 规则评测集（50+ 极端驾驶边角 Case）',
      '本地 Ollama 小模型跑初筛 + 远程大模型互审找逻辑漏洞',
      '人工只复盘失败样本并反写回《知识库可调用规则》',
    ],
    immediateAction: '把你飞书里的《07-安全与人因工程》拆成机器可读的 30 条红线断言，用代码自动审计每一版作品集 PRD。',
  },
  {
    id: 'tier_500w',
    label: '500w–千万 新范式与裁判定义层',
    band: '车企座舱研发总监 / 首席交互科学家',
    rolePositioning: '别人还在套用旧车企规范时，他定义下一代 Agentic Cockpit 的全新评测标尺与红队安全边界。',
    aiRole: '作为红队辩论对手，连续推演 L3 智驾接管失效、大模型幻觉误控车、多乘客隐私越权的灾难路径。',
    humanCore: '定义“什么算好座舱”的新 Benchmark、设计整车级自改进闭环、向业务与安全委员会负责。',
    hmiWorkflowLoop: [
      '构造 L3/Agentic 座舱对抗测试集（诱导大模型在 D 挡执行高危车控）',
      '让模型A生成方案、模型B模拟分心驾驶员与恶意语音攻击',
      '沉淀企业级安全宪法与跨车型复用的软硬协同标准',
    ],
    immediateAction: '在你的作品集最后一页，主动放一张《AI 座舱助手红队边界矩阵》——这会直接把你与普通 UI 设计师拉开代差。',
  },
  {
    id: 'tier_100m',
    label: '上亿级 决策沙盘与押注层',
    band: '主机厂/头部生态路线操盘人视角',
    rolePositioning: 'AI 不负责写任何具体页面，而是模拟未来 12–24 个月技术路线、算力、生态与合规的机会成本。',
    aiRole: '高并发情景推演沙盘：评估自研 OS vs 接入华为/小米生态、纯语音 Agent vs 多屏协同的长期护城河概率分布。',
    humanCore: '承担不对称路线成败决策：决定数亿研发预算投向底盘感知协同、本地端侧大模型还是生态互联。',
    hmiWorkflowLoop: [
      '模拟未来座舱算力成本下降曲线与端侧多模态延迟边界',
      '压测竞品（华为/特斯拉/小米）生态锁死风险与人才稀缺度',
      '把战略押注拆解为可执行的组织KPI与季度演进路线',
    ],
    immediateAction: '用该视角审视你自己的转型：选重庆/成都高增速智驾车企切入（如深蓝/长安/赛力斯），避免与纯传统 GUI 存量红海内卷。',
  },
]

export const SEVEN_HMI_AGENTS = [
  { name: '01 需求拆解智能体', input: '混乱口头/PRD 需求', output: '缺失信号清单 + 场景约束表', humanGate: '确认问题是否真实' },
  { name: '02 状态机检查智能体', input: '功能描述与正常流', output: '11 态完整转移图 + 冲突报警', humanGate: '确认车辆真实传感器能力' },
  { name: '03 驾驶安全检查智能体', input: '交互路径与页面原型', output: '视线离路预估 + 违禁操作拦截', humanGate: '裁定 L1/L2 紧急度与安全责任' },
  { name: '04 多屏协同智能体', input: '待表达信息与控制项', output: 'HUD/仪表/中控/语音职责分配表', humanGate: '避免跨屏重复与余光干扰' },
  { name: '05 异常恢复智能体', input: '断网/超时/感知降级场景', output: '断点保存与物理回退路径', humanGate: '确保绝不进入黑洞死锁态' },
  { name: '06 量产交付检查智能体', input: '定稿交互方案', output: '12 项开发标注 + 埋点 + 用例', humanGate: '对齐研发与测试可实现性' },
  { name: '07 项目复盘智能体', input: '实车路测与面试追问记录', output: '可复用规则更新补丁', humanGate: '沉淀个人护城河资产' },
]
