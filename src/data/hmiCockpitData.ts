export interface CockpitScenario {
  id: 'nominal_cruise' | 'noa_l1_takeover' | 'ev_charge_recovery' | 'apa_park_interrupt'
  label: string
  category: 'aHMI 安全驾驶' | 'iHMI 补能跨端' | 'aHMI 空间泊车'
  alertTier: 'L3 驾驶态' | 'L1 紧急接管' | 'L2 重要异常' | 'L2 安全暂停'
  speedKmh: number
  gear: 'D' | 'P' | 'R'
  socPercent: number
  singleGlanceSec: number
  totalGlanceSec: number
  maxSingleGlanceSec: number
  maxTotalGlanceSec: number
  controlOwner: '系统主导 (NOA)' | '人机切换 (1.8s 倒计时)' | '车主 + 桩端协同' | '系统暂停 / 人工接管'
  hudDisplay: {
    primary: string
    sub: string
    laneStatus: string
    accent: 'blue' | 'red' | 'amber' | 'green'
  }
  clusterDisplay: {
    statusTitle: string
    adasBadge: string
    warningLine: string
    powerFlow: string
  }
  consoleDisplay: {
    activeCard: string
    lockedControls: string
    actionPrompt: string
    recoveryAction: string
  }
  multimodalChannel: {
    voice: string
    haptic: string
    canSignal: string
  }
  sixStepLoop: {
    zhi: string
    pan: string
    gao: string
    kong: string
    zheng: string
    hui: string
  }
}

export const COCKPIT_SCENARIOS: CockpitScenario[] = [
  {
    id: 'nominal_cruise',
    label: '01 高速 NOA 巡航',
    category: 'aHMI 安全驾驶',
    alertTier: 'L3 驾驶态',
    speedKmh: 108,
    gear: 'D',
    socPercent: 74,
    singleGlanceSec: 0.7,
    totalGlanceSec: 2.4,
    maxSingleGlanceSec: 2.0,
    maxTotalGlanceSec: 12.0,
    controlOwner: '系统主导 (NOA)',
    hudDisplay: {
      primary: '108 km/h · NOA 领航激活',
      sub: '前方 650m 保持当前车道 · 目标车距 2.0s',
      laneStatus: '双侧车道线稳定追踪 · 左侧来车已渲染',
      accent: 'blue',
    },
    clusterDisplay: {
      statusTitle: 'SR 3D 感知渲染正常 (Confidence 0.96)',
      adasBadge: 'NOA ACTIVE',
      warningLine: '无 L1/L2 级告警 · DMS 视线专注道路',
      powerFlow: '电驱输出 24 kW · 预测剩余续航 392 km',
    },
    consoleDisplay: {
      activeCard: 'L5 娱乐编辑与深度设置已按车速自动折叠',
      lockedControls: '驾驶态限制：系统设置/视频/复杂文本输入锁定',
      actionPrompt: '仅保留高频 Dock（导航 / 语音 / 空调盲操）',
      recoveryAction: '支持方向盘滚轮一键调距（无需低头）',
    },
    multimodalChannel: {
      voice: '静默守望（不打断驾驶注意力）',
      haptic: '无震动（稳态不产生误导反馈）',
      canSignal: 'ADAS_State=0x03_NOA | Speed=108 | DMS_EyeOnRoad=1',
    },
    sixStepLoop: {
      zhi: '车速 108km/h + DMS 专注 + 传感器置信度 0.96',
      pan: 'L3 稳态信息优先，L5 娱乐/设置降权折叠',
      gao: 'HUD 极简车速+引导箭，仪表呈现 SR 周边车流',
      kong: '系统主导横纵向控制，保留方向盘随时超驰权限',
      zheng: '方向盘轻握电容持续校验 + 车道线蓝光锚定',
      hui: '传感器轻微遮挡时提前 3s 退回 ACC 而非突发退出',
    },
  },
  {
    id: 'noa_l1_takeover',
    label: '02 施工改道 L1 接管',
    category: 'aHMI 安全驾驶',
    alertTier: 'L1 紧急接管',
    speedKmh: 92,
    gear: 'D',
    socPercent: 68,
    singleGlanceSec: 1.1,
    totalGlanceSec: 1.8,
    maxSingleGlanceSec: 2.0,
    maxTotalGlanceSec: 12.0,
    controlOwner: '人机切换 (1.8s 倒计时)',
    hudDisplay: {
      primary: '立即接管方向盘 · 前方锥桶占道',
      sub: 'NOA 将在 1.8s 后退出 · 请向右微调避让',
      laneStatus: '感知置信度骤降 0.41 · 红色边界脉冲锁定',
      accent: 'red',
    },
    clusterDisplay: {
      statusTitle: 'TOI L1 接管请求（视觉 + 声学 + 触觉同步）',
      adasBadge: 'TAKEOVER NOW',
      warningLine: '中控娱乐音频瞬间压低 -18 dB · 优先播报',
      powerFlow: '能量回收预备介入 · AEB 待命阈值收紧',
    },
    consoleDisplay: {
      activeCard: '中控全非安全卡片自动退避，防止视觉竞争',
      lockedControls: '全触控菜单冻结 · 禁止弹窗遮挡主告警区',
      actionPrompt: '接管确认条件：方向盘扭矩 > 2.5 Nm 或制动踏板踩下',
      recoveryAction: '若 4s 未响应：触发渐进减速 + 双闪 + eCall 预备',
    },
    multimodalChannel: {
      voice: '高紧急双音阶提示音 + 短指令“前方施工，请立即接管”',
      haptic: '方向盘双侧高频脉冲震动 + 安全带预紧轻拉',
      canSignal: 'ADAS_TOI=0x01_CRITICAL | SteerTorque_Nm=0.4 | AEB_Armed=1',
    },
    sixStepLoop: {
      zhi: '锥桶占道 + 视觉置信度跌破 0.50 + 脱手检测触发',
      pan: 'L1 最高安全级：强制打断所有 iHMI 音频与浮层',
      gao: 'HUD 红框方向锚点 + 700Hz 急促脉冲提示音 + 方向盘震动',
      kong: '明确控制权移交窗口（1.8s），定义物理超驰阈值',
      zheng: '不以点击关闭为准，仅以扭矩/制动真实物理接管消除告警',
      hui: '接管超时后进入 MRC 最小风险策略（车道内减速停稳）',
    },
  },
  {
    id: 'ev_charge_recovery',
    label: '03 充电热保护中断恢复',
    category: 'iHMI 补能跨端',
    alertTier: 'L2 重要异常',
    speedKmh: 0,
    gear: 'P',
    socPercent: 54,
    singleGlanceSec: 1.4,
    totalGlanceSec: 4.8,
    maxSingleGlanceSec: 2.0,
    maxTotalGlanceSec: 12.0,
    controlOwner: '车主 + 桩端协同',
    hudDisplay: {
      primary: 'P 挡驻车 · 快充已暂停 (54% SOC)',
      sub: '枪口温度 78℃ 触发桩端限流保护 · 预计 3 分钟降温',
      laneStatus: '驻车态已解锁全功能诊断视图与跨端通知',
      accent: 'amber',
    },
    clusterDisplay: {
      statusTitle: 'OBC/BMS 握手状态：PAUSED_THERMAL_LIMIT',
      adasBadge: 'CHARGE PAUSED',
      warningLine: '已自动锁止高压继电器 · 无需拔枪',
      powerFlow: '当前输入 0 kW（降额前 142 kW）· 预估可恢复',
    },
    consoleDisplay: {
      activeCard: '完整异常解释卡：原因 / 费用已冻结 / 3 分钟自动续充倒计时',
      lockedControls: 'P 挡安全解锁：可切换相邻空闲 3 号桩或开启车内小憩',
      actionPrompt: '手机 App 同步收到状态卡片与异常恢复按钮',
      recoveryAction: '支持一键“降温后自动续充”或“结算并解锁电子枪锁”',
    },
    multimodalChannel: {
      voice: '温柔提示：“快充因枪头过热暂停，无需拔枪，约 3 分钟后自动恢复”',
      haptic: '车门解锁轻震确认（仅在用户主动结束订单时）',
      canSignal: 'BMS_ChargeState=0x04_PAUSED | CP_PWM=5% | GunTemp_C=78',
    },
    sixStepLoop: {
      zhi: 'P 挡 + 桩端 CP 信号中断 + 枪口温度传感器 78℃',
      pan: 'L2 重要通知：非安全急险，但需消除用户“坏桩/扣费”焦虑',
      gao: '中控+手机同步说明真实原因、当前 SOC 与实时计费冻结',
      kong: '提供两条可控路径：等待自动续充 / 解锁枪锁换桩',
      zheng: '真实检测电子枪锁电机回弹与订单结算回执，不靠弹窗假成功',
      hui: '降温至 55℃ 后自动恢复握手，断网时保留本地计时与离线结算凭证',
    },
  },
  {
    id: 'apa_park_interrupt',
    label: '04 APA 泊车行人横穿中断',
    category: 'aHMI 空间泊车',
    alertTier: 'L2 安全暂停',
    speedKmh: 4,
    gear: 'R',
    socPercent: 61,
    singleGlanceSec: 0.9,
    totalGlanceSec: 3.1,
    maxSingleGlanceSec: 2.0,
    maxTotalGlanceSec: 12.0,
    controlOwner: '系统暂停 / 人工接管',
    hudDisplay: {
      primary: '自动泊车已暂停 · 右后方检测到行人',
      sub: '距离 0.85m · 驻车制动已施加 · 保持观察周边',
      laneStatus: '360° 透明底盘高亮右后红弧超声波雷达带',
      accent: 'amber',
    },
    clusterDisplay: {
      statusTitle: 'APA_HOLD · 目标车位锁定未丢失',
      adasBadge: 'APA PAUSED',
      warningLine: '车速 0 km/h · EPB 电子驻车已夹紧',
      powerFlow: '倒车轨迹虚线保留 · 等待障碍物清空',
    },
    consoleDisplay: {
      activeCard: '360 环视 + 障碍物方位红区 + 断点续泊进度条 (68%)',
      lockedControls: '隐藏非泊车入口，固定“继续泊入 / 人工接管”双大热区 (≥96px)',
      actionPrompt: '行人离开后 2s 亮起“点击继续”高对比确认按钮',
      recoveryAction: '若连续暂停 >30s 或车门打开，安全退出至 P 挡接管',
    },
    multimodalChannel: {
      voice: '定向右侧声场蜂鸣 + “右后方有行人，泊车已暂停”',
      haptic: '制动踏板轻反馈 + 座椅右侧提醒震动（可选）',
      canSignal: 'APA_Status=0x05_PAUSED | USS_RR_Dist=0.85m | EPB=LOCKED',
    },
    sixStepLoop: {
      zhi: 'R 挡低速 + 右后超声波 0.85m 突降 + 行人目标锁定',
      pan: 'L2 安全暂停：必须立刻驻车并精准告知障碍物方位',
      gao: '360 视图右后扇区红光高亮 + 右声道定向提示音',
      kong: '保留泊车上下文，不直接报错清零，提供继续/接管二选一',
      zheng: '需行人离开安全阈值（>1.5m）且用户点击确认后才重新释放 EPB',
      hui: '30s 超时或开门中断时自动拉起 P 挡并保存失败原因复盘快照',
    },
  },
]

export interface KnowledgeLayer {
  layerId: string
  title: string
  wikiSource: string
  coreQuestion: string
  artifacts: string[]
  keyRule: string
}

export const KNOWLEDGE_LAYERS: KnowledgeLayer[] = [
  {
    layerId: 'L1',
    title: '第一性原理层',
    wikiSource: 'HMI 的第一性原理 / 01-HMI基础认知',
    coreQuestion: '为什么驾驶中不能用手机 App 的效率逻辑？',
    artifacts: ['目标函数公式', '五条设计铁律', '知-判-告-控-证-恢闭环'],
    keyRule: '先设计状态，再设计页面；反馈真实车辆结果，不反馈点击动作。',
  },
  {
    layerId: 'L2',
    title: '状态与风险模型层',
    wikiSource: '07-安全与人因工程 / 状态模型驱动系统',
    coreQuestion: '人-车-环境-系统-任务五维状态如何触发 L1–L4 分级？',
    artifacts: ['11 种标准系统状态机', 'L1-L4 声光电振报警矩阵', 'NHTSA 2.0s/12.0s 视线预算'],
    keyRule: '异常、降级与未知态不是弹窗补丁，而是主状态机的标准分支。',
  },
  {
    layerId: 'L3',
    title: '场景与任务层',
    wikiSource: 'aHMI + iHMI 框架 / 06-车载场景库',
    coreQuestion: '从上车前到离车后 9 大行程节点各自允许什么操作？',
    artifacts: ['aHMI 安全驾驶场景树', 'iHMI 座舱娱乐分区树', '驾驶态触控限制矩阵'],
    keyRule: '行车态强限制复杂输入，驻车态才释放高自由度探索与娱乐。',
  },
  {
    layerId: 'L4',
    title: '交互模式层',
    wikiSource: '03-HMI交互知识库 / 04-视觉 / 05-动效',
    coreQuestion: '如何把重复的接管、中断、多屏接力沉淀成可复用模式？',
    artifacts: ['16 项标准功能模板', '中断恢复通用模式', '状态动效解释规范'],
    keyRule: '动效不是装饰，而是解释控制权移交、空间距离与能量流动的信号。',
  },
  {
    layerId: 'L5',
    title: '量产与交付规则层',
    wikiSource: '08-量产流程与交付物 / 开发标注',
    coreQuestion: '如何让研发、测试与供应商零歧义实现交互规则？',
    artifacts: ['12 项开发标注清单', 'CAN 信号映射表', '实车验收与测试用例'],
    keyRule: '未绑定信号来源、超驰条件与异常兜底的交互稿无法进入量产评审。',
  },
  {
    layerId: 'L6',
    title: '案例与证据层',
    wikiSource: '09-竞品拆解维度 / 10-作品集搭建 / 深蓝思路',
    coreQuestion: '如何用 10–15 分钟评审材料向重庆/成都车企证明实战胜任力？',
    artifacts: ['11 家车企拆解总表', '深蓝 DEEPAL AI Copilot 主案例', '6 个优先交付项目矩阵'],
    keyRule: '作品集按内部设计评审材料结构编写，每一页只证明一项工程决策价值。',
  },
]

export interface OemBenchmark {
  id: string
  brand: string
  systemName: string
  screenLayout: string
  coreStrength: string
  knownTradeoff: string
  portfolioTakeaway: string
  photoPath: string
  photoCaption: string
}

export const OEM_BENCHMARKS: OemBenchmark[] = [
  {
    id: 'deepal',
    brand: '深蓝汽车 / 长安天枢',
    systemName: 'DEEPAL OS 4.1 + HarmonySpace 5',
    screenLayout: '向日葵中控 + AR-HUD + 副驾/后排拓展',
    coreStrength: '柔性桌面、分屏、离车遥控泊车与长安 App Agent 全链路布局，契合重庆招聘重心。',
    knownTradeoff: '传统 GUI 向 Agentic HMI 过渡期间，多模态权限边界与语音兜底仍需精细收敛。',
    portfolioTakeaway: '第一主作品首选：用《DEEPAL AI Copilot + 智驾/泊车接管》直击中高级岗位缺口。',
    photoPath: '/media/cockpit/cockpit-cluster.webp',
    photoCaption: '数字座舱交互与 AR-HUD 多屏协同示意（本地归档实拍）',
  },
  {
    id: 'tesla',
    brand: '特斯拉 Model 3',
    systemName: 'Tesla V12 单屏集成系统',
    screenLayout: '15.4" 横向中控（无传统仪表）',
    coreStrength: '左侧高优驾驶状态栏 + 默认地图主页 + FSD 3D 感知融合，高集成度控车架构。',
    knownTradeoff: '取消实体挡杆与高频物理键，驾驶态边缘视线转移成本需靠大热区补偿。',
    portfolioTakeaway: '学习“无独立仪表下如何在单屏左侧确立不可侵犯的 L1-L3 安全区”。',
    photoPath: '/media/cockpit/tesla-center-hmi.webp',
    photoCaption: 'Tesla Model 3 中控触摸屏实体实拍（Wikimedia Commons CC）',
  },
  {
    id: 'mbux',
    brand: '奔驰 EQS MBUX',
    systemName: 'MBUX Hyperscreen 零层级桌面',
    screenLayout: '三联曲面巨幕（仪表 + 中控 + 副驾）',
    coreStrength: 'Zero-Layer 零层级地图常驻与氛围灯安全联动，高质感微交互物理反馈。',
    knownTradeoff: '多块大屏并行容易造成夜间光污染与副驾视觉余光溢出，需严格防窥与降噪。',
    portfolioTakeaway: '拆解“零层级高优卡片与氛围灯告警通道的协同策略”。',
    photoPath: '/media/cockpit/mbux-hyperscreen.webp',
    photoCaption: 'Mercedes-Benz EQS 实体座舱全景实拍（Wikimedia Commons CC）',
  },
  {
    id: 'bmw',
    brand: '宝马 iDrive',
    systemName: 'iDrive 实体旋钮 + 曲面双联屏',
    screenLayout: '驾驶员偏置弧面双联 + 中央岛台旋钮',
    coreStrength: '物理旋钮盲操阻尼 + 屏显焦点高亮，兼顾高速行驶低视线离路与精准选择。',
    knownTradeoff: '触控优先的新功能增多后，旋钮层级映射需避免深层列表迷航。',
    portfolioTakeaway: '在方案中保留“物理超驰/滚轮确认”作为驾驶态降分心兜底路径。',
    photoPath: '/media/cockpit/bmw-idrive-hmi.webp',
    photoCaption: 'BMW i 系列中控信息屏实拍（Wikimedia Commons CC）',
  },
  {
    id: 'taycan',
    brand: '保时捷 Taycan',
    systemName: '曲面全液晶仪表 + 双中控协同',
    screenLayout: '16.8" 曲面仪表 + 10.9" 中控 + 触控副屏',
    coreStrength: '以驾驶员视线轴线为核心的曲面防反光布置，驾驶模式切换状态响应极快。',
    knownTradeoff: '副屏承担空调风向精细拖拽，行驶态盲操门槛高于物理拨片。',
    portfolioTakeaway: '参考“驾驶域（曲面仪表）与舒适域（下斜屏）的物理职责硬隔离”。',
    photoPath: '/media/cockpit/taycan-curved-cockpit.webp',
    photoCaption: 'Porsche Taycan GTS 曲面仪表与座舱实拍（Wikimedia Commons CC）',
  },
  {
    id: 'hud_adas',
    brand: '主流智驾 + AR-HUD 标杆',
    systemName: '风挡投影 + 车外感知融合',
    screenLayout: '前风挡 AR-HUD + 仪表 SR + 车顶感知套件',
    coreStrength: '把车道保持、碰撞边界与转向箭直接贴合现实路面，显著压缩视线离路时间。',
    knownTradeoff: '强逆光/隧道明暗突变与感知抖动易破坏信任，必须配置信度过滤与降级态。',
    portfolioTakeaway: '在辅助驾驶与充电导航案例中定义 HUD 与仪表的分层信息密度。',
    photoPath: '/media/cockpit/windshield-hud.webp',
    photoCaption: '车载前风挡 HUD 实景投影实拍（Wikimedia Commons CC）',
  },
]

export const EXTRA_OEM_MATRIX = [
  { brand: '理想汽车', focus: '家庭四屏空间 + 任务大师自动化 + 理想同学主动场景联动' },
  { brand: '蔚来 NIO', focus: 'NOMI 情感化具身交互 + Banyan 换电补能闭环 + 高致密卡片体系' },
  { brand: '小鹏汽车', focus: 'XNGP 全场景智驾 SR 渲染一致性 + 行业标杆级全场景免唤醒语音' },
  { brand: '问界 HarmonySpace', focus: '手机-车机无感流转（超级桌面）+ 小艺大模型多意图连续执行' },
  { brand: '小米澎湃 OS', focus: '人车家生态硬件外设挂载 + 物理按键磁吸扩展 + 手机同源动效' },
  { brand: 'CarPlay / AAOS', focus: '严格驾驶模板（Template）与行车文本字数/列表深度硬性法规限制' },
]

export const HMI_VS_APP_MATRIX = [
  { dimension: '使用环境', normalApp: '静止、注意力集中', vehicleHmi: '移动、注意力分散' },
  { dimension: '操作时间', normalApp: '可以长时间浏览', vehicleHmi: '必须快速完成' },
  { dimension: '信息密度', normalApp: '可高可低', vehicleHmi: '必须克制' },
  { dimension: '容错要求', normalApp: '中等', vehicleHmi: '极高' },
  { dimension: '安全要求', normalApp: '体验问题', vehicleHmi: '可能影响驾驶安全' },
  { dimension: '输入方式', normalApp: '触控为主', vehicleHmi: '触控、语音、方向盘、实体键、多屏联动' },
  { dimension: '反馈方式', normalApp: '视觉为主', vehicleHmi: '视觉、声音、动效、触觉、语音' },
]

export const COCKPIT_SCREEN_ROLES = [
  { screen: '仪表屏', role: '驾驶核心信息', focus: '速度、挡位、能耗、报警、辅助驾驶状态' },
  { screen: '中控屏', role: '控车、导航、娱乐、设置', focus: '功能组织、任务效率、状态反馈' },
  { screen: 'HUD', role: '前挡风信息提示', focus: '极简、低干扰、强安全' },
  { screen: '副驾屏', role: '娱乐、导航辅助', focus: '隐私、联动、娱乐体验' },
  { screen: '后排屏', role: '娱乐、空调、座椅', focus: '简单、遥控、内容消费' },
  { screen: '手机互联', role: 'CarPlay / Android Auto', focus: '映射规范、车机兼容' },
]

