import { motion } from 'motion/react'
import { ArrowDownRight, ShieldCheck } from 'lucide-react'

const MEDIA_BASE = import.meta.env.BASE_URL

const KPI_STRIP = [
  { label: '飞书知识库根节点', value: '23 节点 / 6 层决策架构', note: '主业：HMI-设计知识库' },
  { label: '人因视线安全门禁', value: '≤ 2.0s 单次 / 12.0s 累计', note: 'NHTSA Visual-Manual 基准' },
  { label: '报警优先分级', value: 'L1 接管 → L4 延后通知', note: '声光电振多模态隔离' },
  { label: 'GitHub 核验工作台', value: '20 活跃项目 + 3 实测路径', note: '2026-12-14 API 校验' },
]

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--safe-green)]" aria-hidden="true" />
              <span>状态模型驱动 · 风险驱动 · 证据驱动的智能座舱系统</span>
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-5xl sm:leading-[1.12]">
              在有限驾驶注意力下，
              <br />
              消除人车状态与控制权不确定性
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              基于飞书《主业：HMI-设计知识库》重构的量产级智能座舱决策工程台。把静态笔记编译为可交互的多屏状态机仿真、NHTSA
              视线预算校验、11 家车企拆解标尺与 20 个本地/远程多智能体闭环。
            </p>

            <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                HMI 核心骨架与目标函数
              </div>
              <div className="mt-2 font-mono text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                闭环主轴：知（状态感知）→ 判（风险分级）→ 告（多屏表达）→ 控（人机权限）→ 证（物理结果）→ 恢（异常兜底）
              </div>
              <div className="mt-2 font-mono text-xs text-[var(--adas-blue)]">
                HMI 价值 = (正确行动概率 × 理解速度 × 状态可信度 × 恢复能力) ÷ (注意力成本 × 错误操作风险)
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--adas-blue)] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <span>进入多屏状态仿真器</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#workbenches"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--adas-blue)]"
              >
                <span>查看 20 工作台实测排名</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28, delay: 0.08 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="cockpit-card overflow-hidden rounded-2xl">
              <div className="relative aspect-video bg-[var(--bg-elevated)]">
                <video
                  src={`${MEDIA_BASE}media/videos/ahmi-safety-reel.mp4`}
                  poster={`${MEDIA_BASE}media/cockpit/windshield-hud.webp`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#8CC5FF]">
                    aHMI Safety &amp; Perception Telemetry Reel
                  </div>
                  <div className="mt-0.5 text-xs text-white/90">
                    智驾感知车体 · 风挡 HUD 实景投影 · 全液晶仪表多屏实拍联播
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs">
                <div className="p-3">
                  <div className="text-[var(--ink-muted)]">主攻岗位切口</div>
                  <div className="mt-0.5 font-medium text-[var(--ink-primary)]">游戏交互 → 智能座舱 HMI</div>
                </div>
                <div className="p-3">
                  <div className="text-[var(--ink-muted)]">精力分配权重</div>
                  <div className="mt-0.5 font-mono font-medium tabular-nums text-[var(--ink-primary)]">
                    交互 40 / 视觉 25 / 动效 20 / 量产 15
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_STRIP.map((kpi) => (
            <div key={kpi.label} className="cockpit-card rounded-xl p-4">
              <div className="text-xs text-[var(--ink-muted)]">{kpi.label}</div>
              <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--ink-primary)]">
                {kpi.value}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-secondary)]">{kpi.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
