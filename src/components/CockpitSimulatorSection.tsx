import { useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Eye, Radio, ShieldAlert, Volume2 } from 'lucide-react'
import { COCKPIT_SCENARIOS, type CockpitScenario } from '../data/hmiCockpitData'

const MEDIA_BASE = import.meta.env.BASE_URL

function getAccentStyle(accent: CockpitScenario['hudDisplay']['accent']) {
  if (accent === 'red') return 'border-[var(--alert-red)] bg-[var(--alert-red-soft)] text-[var(--alert-red)]'
  if (accent === 'amber') return 'border-[var(--warn-amber)] bg-[var(--warn-amber-soft)] text-[var(--warn-amber)]'
  if (accent === 'green') return 'border-[var(--safe-green)] bg-[var(--safe-green-soft)] text-[var(--safe-green)]'
  return 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--adas-blue)]'
}

export function CockpitSimulatorSection() {
  const [activeId, setActiveId] = useState<CockpitScenario['id']>('noa_l1_takeover')
  const scenario = COCKPIT_SCENARIOS.find((s) => s.id === activeId) ?? COCKPIT_SCENARIOS[0]

  const glanceRatio = Math.min(100, Math.round((scenario.singleGlanceSec / scenario.maxSingleGlanceSec) * 100))
  const totalRatio = Math.min(100, Math.round((scenario.totalGlanceSec / scenario.maxTotalGlanceSec) * 100))

  const loopSteps = [
    { key: '知', text: scenario.sixStepLoop.zhi },
    { key: '判', text: scenario.sixStepLoop.pan },
    { key: '告', text: scenario.sixStepLoop.gao },
    { key: '控', text: scenario.sixStepLoop.kong },
    { key: '证', text: scenario.sixStepLoop.zheng },
    { key: '恢', text: scenario.sixStepLoop.hui },
  ]

  return (
    <section id="simulator" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
              Interactive Multi-Screen HMI State Simulator
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              多屏状态机交互仿真与 NHTSA 视线预算校验台
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]">
              切换 4 类高频实车状态，实时观察 AR-HUD、12.3&quot; 仪表屏、15.6&quot; 中控屏、声学/触觉通道的职责硬隔离，以及「知-判-告-控-证-恢」如何防止异常进入黑洞态。
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="驾驶状态场景切换">
            {COCKPIT_SCENARIOS.map((item) => {
              const selected = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          key={scenario.id}
          initial={{ opacity: 0.65, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left 8 cols: Multi-Screen Synchronized Cockpit View */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            {/* Telemetry Banner */}
            <div className="cockpit-card flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${getAccentStyle(scenario.hudDisplay.accent)}`}>
                  {scenario.alertTier}
                </span>
                <span className="text-xs font-medium text-[var(--ink-secondary)]">{scenario.category}</span>
                <span className="font-mono text-xs text-[var(--ink-primary)]">控制权：{scenario.controlOwner}</span>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs tabular-nums text-[var(--ink-primary)]">
                <span>SPD {scenario.speedKmh} km/h</span>
                <span>GEAR {scenario.gear}</span>
                <span>SOC {scenario.socPercent}%</span>
              </div>
            </div>

            {/* AR-HUD Projection Strip */}
            <div className={`rounded-xl border p-4 ${getAccentStyle(scenario.hudDisplay.accent)}`}>
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider opacity-85">
                <span>SCREEN 01 · 前风挡 AR-HUD（即时驾驶行动层）</span>
                <span>视线零低头区</span>
              </div>
              <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <div className="text-lg font-semibold text-[var(--ink-primary)]">{scenario.hudDisplay.primary}</div>
                  <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">{scenario.hudDisplay.sub}</div>
                </div>
                <div className="shrink-0 rounded-lg border border-current/25 bg-[var(--bg-page)]/60 px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)]">
                  {scenario.hudDisplay.laneStatus}
                </div>
              </div>
            </div>

            {/* Dual Screens: Cluster + Center Console */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cockpit-card rounded-xl p-4">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    SCREEN 02 · 12.3&quot; 仪表屏（持续状态）
                  </span>
                  <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-primary)]">
                    {scenario.clusterDisplay.adasBadge}
                  </span>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="font-medium text-[var(--ink-primary)]">{scenario.clusterDisplay.statusTitle}</div>
                  <div className="flex items-start gap-2 rounded-lg bg-[var(--bg-elevated)] p-2.5 text-[var(--ink-secondary)]">
                    {scenario.hudDisplay.accent === 'red' ? (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--alert-red)]" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn-amber)]" aria-hidden="true" />
                    )}
                    <span>{scenario.clusterDisplay.warningLine}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[var(--ink-muted)]">{scenario.clusterDisplay.powerFlow}</div>
                </div>
              </div>

              <div className="cockpit-card rounded-xl p-4">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    SCREEN 03 · 15.6&quot; 中控屏（操作与隔离）
                  </span>
                  <span className="font-mono text-[11px] text-[var(--safe-green)]">按车速动态受控</span>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="font-medium text-[var(--ink-primary)]">{scenario.consoleDisplay.activeCard}</div>
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5 text-[var(--ink-secondary)]">
                    <div>{scenario.consoleDisplay.lockedControls}</div>
                    <div className="mt-1.5 font-medium text-[var(--ink-primary)]">
                      {scenario.consoleDisplay.actionPrompt}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[var(--adas-blue)]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{scenario.consoleDisplay.recoveryAction}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Multimodal Voice + Haptic + CAN Strip */}
            <div className="cockpit-card rounded-xl p-4">
              <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--adas-blue)]" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[var(--ink-primary)]">听觉与语音通道</div>
                    <div className="mt-0.5 text-[var(--ink-secondary)]">{scenario.multimodalChannel.voice}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Radio className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn-amber)]" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[var(--ink-primary)]">触觉与实体通道</div>
                    <div className="mt-0.5 text-[var(--ink-secondary)]">{scenario.multimodalChannel.haptic}</div>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-[var(--ink-primary)]">底层车辆信号契约</div>
                  <code className="mt-1 block break-all rounded bg-[var(--bg-elevated)] px-2 py-1 text-[11px] text-[var(--safe-green)]">
                    {scenario.multimodalChannel.canSignal}
                  </code>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 cols: NHTSA Glance Budget + 6-Step Loop + Video */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <div className="cockpit-card rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <Eye className="h-4 w-4 text-[var(--adas-blue)]" aria-hidden="true" />
                  <span>NHTSA 视线离路人因预算</span>
                </div>
                <span className="rounded bg-[var(--safe-green-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--safe-green)]">
                  PASS 合规
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-[var(--ink-secondary)]">单次瞥视预估</span>
                    <span className="text-[var(--ink-primary)]">
                      {scenario.singleGlanceSec.toFixed(1)}s / {scenario.maxSingleGlanceSec.toFixed(1)}s
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--adas-blue)] transition-all duration-300"
                      style={{ width: `${glanceRatio}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-[var(--ink-secondary)]">任务累计离路</span>
                    <span className="text-[var(--ink-primary)]">
                      {scenario.totalGlanceSec.toFixed(1)}s / {scenario.maxTotalGlanceSec.toFixed(1)}s
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--safe-green)] transition-all duration-300"
                      style={{ width: `${totalRatio}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="cockpit-card rounded-xl p-4">
              <div className="text-xs font-semibold text-[var(--ink-primary)]">六步状态闭环校验（知-判-告-控-证-恢）</div>
              <div className="mt-3 space-y-2">
                {loopSteps.map((st) => (
                  <div key={st.key} className="flex items-start gap-2.5 text-xs">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[var(--bg-elevated)] font-mono text-[11px] font-semibold text-[var(--adas-blue)]">
                      {st.key}
                    </span>
                    <span className="text-[var(--ink-secondary)] leading-relaxed">{st.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cockpit-card overflow-hidden rounded-xl">
              <div className="aspect-video bg-[var(--bg-elevated)]">
                <video
                  src={`${MEDIA_BASE}media/videos/ihmi-charging-reel.mp4`}
                  poster={`${MEDIA_BASE}media/cockpit/mbux-hyperscreen.webp`}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5 text-[11px] text-[var(--ink-secondary)]">
                iHMI 座舱与补能实拍联播（MBUX Hyperscreen · Model 3 中控 · 充电桩跨端现场）
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="cockpit-card overflow-hidden rounded-xl">
                <img
                  src={`${MEDIA_BASE}media/cockpit/adas-lidar-vehicle.webp`}
                  alt="搭载车顶多线激光雷达与周视传感套件的 ADAS 路测车辆"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
                <div className="px-2.5 py-1.5 text-[10px] text-[var(--ink-secondary)]">
                  aHMI · L2-L4 智驾路测感知硬件实体
                </div>
              </div>
              <div className="cockpit-card overflow-hidden rounded-xl">
                <img
                  src={`${MEDIA_BASE}media/cockpit/ev-charging-bay.webp`}
                  alt="城市公共电动汽车快充桩与车辆插枪补能实拍现场"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
                <div className="px-2.5 py-1.5 text-[10px] text-[var(--ink-secondary)]">
                  iHMI · 充电插枪握手与热保护跨端场景
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
