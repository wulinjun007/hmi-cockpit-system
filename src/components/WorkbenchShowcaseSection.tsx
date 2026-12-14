import { useEffect, useState } from 'react'
import { Check, Copy, ExternalLink, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import {
  BENCHMARK_TASK_SPEC,
  EXECUTION_BRANCHES,
  TOP3_VERIFICATION_SUMMARY,
  WORKBENCHES,
  type ExecutionBranch,
  type FlowStep,
  type RoutingMode,
  type WorkbenchItem,
} from '../data/workbenchesData'

const MEDIA_BASE = import.meta.env.BASE_URL

function badgeStyle(badge: WorkbenchItem['badge']) {
  if (badge === '实测通过') return 'border-[var(--safe-green)]/40 bg-[var(--safe-green-soft)] text-[var(--safe-green)]'
  if (badge === '实测受限') return 'border-[var(--warn-amber)]/40 bg-[var(--warn-amber-soft)] text-[var(--warn-amber)]'
  if (badge === '官方演示可见') return 'border-[var(--adas-blue)]/40 bg-[var(--adas-blue-soft)] text-[var(--adas-blue)]'
  return 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
}

function stepToneColor(tone?: FlowStep['tone']) {
  if (tone === 'gate') return '#FF9F0A'
  if (tone === 'local') return '#30D158'
  if (tone === 'remote') return '#0A84FF'
  return '#8E99AA'
}

function WorkbenchFlowSvg({ steps, title }: { steps: FlowStep[]; title: string }) {
  const count = steps.length
  const boxW = 156
  const gap = 28
  const startX = 16
  const totalW = startX * 2 + count * boxW + (count - 1) * gap
  const svgH = 98

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3">
      <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
        <span>中文机制流程图 · {title}</span>
        <span className="font-mono">本地/远程/人工门禁路由</span>
      </div>
      <svg
        viewBox={`0 0 ${totalW} ${svgH}`}
        className="h-auto w-full min-w-[480px] lg:min-w-0"
        role="img"
        aria-label={`${title} 中文工作流架构图`}
      >
        <defs>
          <marker
            id="wb-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#6E7889" />
          </marker>
        </defs>
        {steps.map((st, idx) => {
          const x = startX + idx * (boxW + gap)
          const stroke = stepToneColor(st.tone)
          return (
            <g key={`${st.label}-${idx}`}>
              {idx < count - 1 && (
                <line
                  x1={x + boxW}
                  y1={48}
                  x2={x + boxW + gap - 3}
                  y2={48}
                  stroke="#6E7889"
                  strokeWidth="1.6"
                  markerEnd="url(#wb-arrow)"
                />
              )}
              <rect
                x={x}
                y={14}
                width={boxW}
                height={68}
                rx={10}
                fill="var(--bg-surface)"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <text
                x={x + boxW / 2}
                y={40}
                textAnchor="middle"
                fill="var(--ink-primary)"
                fontSize="12"
                fontWeight="600"
              >
                {st.label}
              </text>
              <text
                x={x + boxW / 2}
                y={61}
                textAnchor="middle"
                fill={stroke}
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {st.sub}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function WorkbenchShowcaseSection() {
  const [filterMode, setFilterMode] = useState<'全部' | RoutingMode>('全部')
  const [selectedRank, setSelectedRank] = useState<number>(1)
  const [copiedRank, setCopiedRank] = useState<number | null>(null)

  const [branchId, setBranchId] = useState<ExecutionBranch['id']>('timeout')
  const [branchStepIdx, setBranchStepIdx] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  const filteredWorkbenches =
    filterMode === '全部' ? WORKBENCHES : WORKBENCHES.filter((w) => w.routingMode === filterMode)

  const activeWb = WORKBENCHES.find((w) => w.rank === selectedRank) ?? WORKBENCHES[0]
  const activeBranch = EXECUTION_BRANCHES.find((b) => b.id === branchId) ?? EXECUTION_BRANCHES[0]
  const activeStep = activeBranch.steps[branchStepIdx] ?? activeBranch.steps[0]

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setBranchStepIdx((prev) => {
        if (prev >= activeBranch.steps.length - 1) {
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 1800)
    return () => window.clearInterval(timer)
  }, [isPlaying, activeBranch.steps.length])

  function handleCopy(rank: number, cmd: string) {
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopiedRank(rank)
    window.setTimeout(() => setCopiedRank((cur) => (cur === rank ? null : cur)), 1600)
  }

  function handleBranchChange(id: ExecutionBranch['id']) {
    setBranchId(id)
    setBranchStepIdx(0)
    setIsPlaying(false)
  }

  function handleStepperKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setIsPlaying(false)
      setBranchStepIdx((p) => Math.min(activeBranch.steps.length - 1, p + 1))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setIsPlaying(false)
      setBranchStepIdx((p) => Math.max(0, p - 1))
    }
  }

  return (
    <section id="workbenches" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            03 · GitHub 20 个本地/远程多智能体工作台实测图谱
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            排名总表 → 逐项图解 → 三分支演示 → 可复制试跑指令
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            检索日期 <span className="font-mono tabular-nums">{BENCHMARK_TASK_SPEC.dateStamp}</span>
            ；权重：业务适配 40% + 本地与远程协同 30% + 运行追踪与恢复 20% + 维护与许可 10%（Stars 作同分参考）。
          </p>
        </div>

        {/* Unified Benchmark Spec Box + Video */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="cockpit-card min-w-0 rounded-2xl p-5 lg:col-span-7">
            <div className="text-xs font-semibold text-[var(--adas-blue)]">{BENCHMARK_TASK_SPEC.unifiedTaskTitle}</div>
            <div className="mt-3 space-y-2 text-xs leading-relaxed">
              <div>
                <span className="font-semibold text-[var(--ink-primary)]">输入样本：</span>
                <span className="text-[var(--ink-secondary)]">{BENCHMARK_TASK_SPEC.inputSample}</span>
              </div>
              <div>
                <span className="font-semibold text-[var(--ink-primary)]">交付产物：</span>
                <span className="text-[var(--ink-secondary)]">{BENCHMARK_TASK_SPEC.deliverables}</span>
              </div>
              <div>
                <span className="font-semibold text-[var(--ink-primary)]">通过标准：</span>
                <span className="text-[var(--safe-green)]">{BENCHMARK_TASK_SPEC.passCriteria}</span>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--ink-muted)]">
                纳入范围：{BENCHMARK_TASK_SPEC.inclusionScope}
              </div>
            </div>
          </div>

          <div className="cockpit-card min-w-0 overflow-hidden rounded-2xl lg:col-span-5">
            <div className="aspect-video bg-[var(--bg-elevated)]">
              <video
                src={`${MEDIA_BASE}media/videos/agent-loop-reel.mp4`}
                poster={`${MEDIA_BASE}media/workbenches/dify-ui.webp`}
                controls
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-4 py-2.5 text-[11px] text-[var(--ink-secondary)]">
              多智能体工作台官方界面联播（Dify 画布 · n8n 节点 · OpenHands 沙盒）
            </div>
          </div>
        </div>

        {/* 1. 排名总表 + 2. 逐项图解器 */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6 cols: Filterable Ranked Table */}
          <div className="cockpit-card min-w-0 overflow-hidden rounded-2xl lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3">
              <span className="text-xs font-semibold text-[var(--ink-primary)]">
                排名总表（点击任意一行切换右侧图解）
              </span>
              <div className="flex flex-wrap gap-1">
                {(['全部', '多智能体协作', '按任务自动选模型', '手动切换'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFilterMode(mode)}
                    className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                      filterMode === mode
                        ? 'bg-[var(--adas-blue)] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[540px] overflow-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead className="sticky top-0 z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[11px] text-[var(--ink-muted)]">
                  <tr>
                    <th className="px-3 py-2 font-medium">#</th>
                    <th className="px-3 py-2 font-medium">项目</th>
                    <th className="px-3 py-2 font-medium tabular-nums">适40/协30/恢20/维10</th>
                    <th className="px-3 py-2 font-medium tabular-nums">总分</th>
                    <th className="px-3 py-2 font-medium">核验状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filteredWorkbenches.map((wb) => {
                    const isSelected = wb.rank === activeWb.rank
                    return (
                      <tr
                        key={wb.repo}
                        onClick={() => setSelectedRank(wb.rank)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[var(--adas-blue-soft)]' : 'hover:bg-[var(--bg-elevated)]/70'
                        }`}
                      >
                        <td className="px-3 py-2.5 font-mono tabular-nums text-[var(--ink-muted)]">{wb.rank}</td>
                        <td className="px-3 py-2.5">
                          <div className="font-semibold text-[var(--ink-primary)]">{wb.name}</div>
                          <div className="font-mono text-[10px] tabular-nums text-[var(--ink-muted)]">
                            ★ {wb.stars.toLocaleString()} · {wb.routingMode}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 font-mono text-[11px] tabular-nums text-[var(--ink-secondary)]">
                          {wb.fitScore}/{wb.collabScore}/{wb.recoveryScore}/{wb.maintScore}
                        </td>
                        <td className="px-3 py-2.5 font-mono font-semibold tabular-nums text-[var(--ink-primary)]">
                          {wb.totalScore}
                        </td>
                        <td className="px-3 py-2.5">
                          <span className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-medium ${badgeStyle(wb.badge)}`}>
                            {wb.badge}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 6 cols: Selected Project Detailed Inspector */}
          <div className="cockpit-card min-w-0 space-y-4 rounded-2xl p-5 lg:col-span-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--adas-blue)]">
                    RANK #{activeWb.rank}
                  </span>
                  <span className={`rounded border px-2 py-0.5 text-[11px] font-medium ${badgeStyle(activeWb.badge)}`}>
                    {activeWb.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">{activeWb.latestRelease}</span>
                </div>
                <h3 className="mt-1 text-lg font-semibold text-[var(--ink-primary)]">{activeWb.name}</h3>
                <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {activeWb.repo} · {activeWb.license} · 更新 {activeWb.pushedAt}
                </div>
              </div>

              <a
                href={activeWb.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--adas-blue)]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {activeWb.screenshotPath && (
              <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                <img
                  src={`${MEDIA_BASE}${activeWb.screenshotPath.replace(/^\//, '')}`}
                  alt={activeWb.screenshotCaption}
                  className="aspect-video w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="border-t border-[var(--border-hairline)] px-3 py-1.5 text-[11px] text-[var(--ink-secondary)]">
                  {activeWb.screenshotCaption}
                </div>
              </div>
            )}

            <WorkbenchFlowSvg steps={activeWb.flowSteps} title={activeWb.name} />

            <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5">
                <span className="font-semibold text-[var(--ink-muted)]">客户端运行位置：</span>
                <span className="text-[var(--ink-primary)]">{activeWb.clientLocation}</span>
              </div>
              <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5">
                <span className="font-semibold text-[var(--ink-muted)]">推理发生位置：</span>
                <span className="text-[var(--ink-primary)]">{activeWb.inferenceLocation}</span>
              </div>
              <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5">
                <span className="font-semibold text-[var(--ink-muted)]">智能体交接机制：</span>
                <span className="text-[var(--ink-primary)]">{activeWb.handoffMethod}</span>
              </div>
              <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5">
                <span className="font-semibold text-[var(--ink-muted)]">原始数据与产物存储：</span>
                <span className="text-[var(--ink-primary)]">{activeWb.storageLocation}</span>
              </div>
            </div>

            <div className="space-y-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-xs">
              <div>
                <span className="font-semibold text-[var(--adas-blue)]">可借用做法：</span>
                <span className="text-[var(--ink-primary)]">{activeWb.borrowPattern}</span>
              </div>
              <div>
                <span className="font-semibold text-[var(--ink-muted)]">核验证据：</span>
                <span className="text-[var(--ink-secondary)]">{activeWb.evidenceNote}</span>
              </div>
            </div>

            {/* Trial Command */}
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--safe-green)]">
                  可复制试跑指令
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(activeWb.rank, activeWb.trialCommand)}
                  className="inline-flex items-center gap-1 rounded bg-[var(--bg-elevated)] px-2 py-1 text-[11px] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  {copiedRank === activeWb.rank ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--safe-green)]" aria-hidden="true" />
                      <span>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>复制指令</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-1.5 overflow-x-auto whitespace-pre-wrap break-all font-mono text-[11px] text-[var(--ink-primary)]">
                {activeWb.trialCommand}
              </pre>
              <div className="mt-1.5 text-[11px] text-[var(--ink-secondary)]">
                通过条件：{activeWb.trialPassCondition}
              </div>
            </div>
          </div>
        </div>

        {/* 3. 分支演示：正常执行 / 模型超时 / 人工退回 */}
        <div
          className="cockpit-card mt-8 rounded-2xl p-5 sm:p-6"
          tabIndex={0}
          onKeyDown={handleStepperKeyDown}
          aria-label="三分支执行路径交互步进器（支持方向键左右切换步骤）"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-center">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--adas-blue)]">
                Interactive 3-Branch State Recovery Stepper
              </div>
              <h3 className="mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                三条核心执行路径交互推演（支持点击节点、播放/暂停与键盘 ← / → 切步）
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {EXECUTION_BRANCHES.map((br) => {
                const active = br.id === branchId
                return (
                  <button
                    key={br.id}
                    type="button"
                    onClick={() => handleBranchChange(br.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {br.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[var(--ink-secondary)]">{activeBranch.summary}</p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="上一步"
                onClick={() => {
                  setIsPlaying(false)
                  setBranchStepIdx((p) => Math.max(0, p - 1))
                }}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5 text-[var(--ink-primary)] hover:border-[var(--adas-blue)]"
              >
                <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>暂停</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>逐步播放</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="下一步"
                onClick={() => {
                  setIsPlaying(false)
                  setBranchStepIdx((p) => Math.min(activeBranch.steps.length - 1, p + 1))
                }}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5 text-[var(--ink-primary)] hover:border-[var(--adas-blue)]"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="重置步骤"
                onClick={() => {
                  setIsPlaying(false)
                  setBranchStepIdx(0)
                }}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Clickable 4-Step Node Track */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeBranch.steps.map((st, idx) => {
              const selected = idx === branchStepIdx
              return (
                <button
                  key={st.nodeName}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false)
                    setBranchStepIdx(idx)
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="font-mono text-[11px] font-semibold text-[var(--adas-blue)]">
                    STEP {st.stepIndex} / {activeBranch.steps.length}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">{st.nodeName}</div>
                  <div className="mt-1 text-[11px] text-[var(--ink-secondary)]">{st.actor}</div>
                </button>
              )
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <div className="font-semibold text-[var(--ink-muted)]">当前节点执行态</div>
                <div className="mt-1 leading-relaxed text-[var(--ink-primary)]">{activeStep.statusText}</div>
              </div>
              <div>
                <div className="font-semibold text-[var(--ink-muted)]">保留产物（防重复执行）</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {activeStep.retainedArtifacts.map((art) => (
                    <span
                      key={art}
                      className="rounded border border-[var(--safe-green)]/40 bg-[var(--safe-green-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--safe-green)]"
                    >
                      {art}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-semibold text-[var(--ink-muted)]">工程恢复裁决</div>
                <div className="mt-1 leading-relaxed text-[var(--ink-primary)]">{activeStep.decisionNote}</div>
              </div>
            </div>
          </div>

          {/* 4. Top-3 Verification Telemetry + Ported Mechanism */}
          <div className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4 text-xs">
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3 text-[var(--ink-secondary)]">
              <span className="font-semibold text-[var(--ink-primary)]">单模型基线对照：</span>
              {TOP3_VERIFICATION_SUMMARY.baselineResult}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {TOP3_VERIFICATION_SUMMARY.top3Records.map((rec) => (
                <div key={rec.rank} className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--ink-primary)]">#{rec.rank} {rec.name}</span>
                    <span className="font-mono text-[11px] text-[var(--adas-blue)]">{rec.status}</span>
                  </div>
                  <div className="mt-1.5 text-[var(--ink-primary)]">{rec.metrics}</div>
                  <div className="mt-1.5 text-[11px] text-[var(--ink-muted)]">未验证项：{rec.unverified}</div>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[var(--safe-green)]/35 bg-[var(--safe-green-soft)] p-3 text-[var(--ink-primary)]">
              {TOP3_VERIFICATION_SUMMARY.mostValuableMechanism}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
