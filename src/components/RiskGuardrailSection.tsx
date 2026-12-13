import { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { TWENTY_RISK_GUARDRAILS, type RiskGuardrailItem } from '../data/strategyAndVerificationData'

export function RiskGuardrailSection() {
  const [group, setGroup] = useState<'全部' | RiskGuardrailItem['group']>('全部')
  const items =
    group === '全部'
      ? TWENTY_RISK_GUARDRAILS
      : TWENTY_RISK_GUARDRAILS.filter((r) => r.group === group)

  return (
    <section id="risk-guardrails" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--warn-amber)]">
              07 · 20 项转岗认知与执行风险防呆看板
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              反分析瘫痪 · 反完美主义 · 90 天双城投递硬约束
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
              把所有容易导致“只学不投、只改不发、被游戏背景绑架”的心理陷阱写成条件-动作规则，一旦触发即强制切回最小可执行投递动作。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['全部', '执行瘫痪型', '定位与作品集型', '市场与心理型'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  group === g
                    ? 'border-[var(--warn-amber)] bg-[var(--warn-amber-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Hard Deadline Strip */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[var(--warn-amber)]/35 bg-[var(--warn-amber-soft)] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn-amber)]" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-[var(--ink-primary)]">
              <span className="font-semibold">本月唯一主线置顶约束：</span>
              完成并投递 3 个 HMI 核心案例（深蓝 AI Copilot / L2+ NOA 接管 / 充电异常恢复），成都与重庆各投 5–8 个岗位；其余副业与新工具研究一律延后。
            </div>
          </div>
          <span className="shrink-0 rounded-md bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--warn-amber)]">
            HARD LIMIT · 3 CASES
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="cockpit-card flex flex-col justify-between rounded-xl p-4">
              <div>
                <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                  <span className="font-mono">R-{String(item.id).padStart(2, '0')}</span>
                  <span>{item.group}</span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">{item.title}</h3>
                <div className="mt-1.5 text-[11px] text-[var(--warn-amber)]">诱因：{item.symptom}</div>
              </div>
              <div className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                解法：{item.counterMeasure}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
