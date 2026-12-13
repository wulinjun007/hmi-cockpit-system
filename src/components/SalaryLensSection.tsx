import { useState } from 'react'
import { Bot, Cpu, UserCheck } from 'lucide-react'
import { SALARY_TIERS, SEVEN_HMI_AGENTS, type SalaryTier } from '../data/expertAndSalaryData'

export function SalaryLensSection() {
  const [activeTierId, setActiveTierId] = useState<SalaryTier['id']>('tier_30w')
  const tier = SALARY_TIERS.find((t) => t.id === activeTierId) ?? SALARY_TIERS[0]

  return (
    <section id="salary-lens" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            02 · 四档年薪 AI 使用范式与 HMI 护城河工作流
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            不是谁 Prompt 写得好，而是谁掌握评价标准与验证回路
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            薪资越高，AI 承担“执行层”的比例越低，承担“反证、推演、红队评估”的比例越高；人类牢牢守住目标函数、安全判断与不对称决策权。
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="tablist" aria-label="四档年薪角色切换">
          {SALARY_TIERS.map((item) => {
            const active = item.id === activeTierId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTierId(item.id)}
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  active
                    ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono text-sm font-semibold text-[var(--ink-primary)]">{item.label}</div>
                <div className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{item.band}</div>
              </button>
            )
          })}
        </div>

        <div className="cockpit-card mt-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-lg font-semibold text-[var(--ink-primary)]">{tier.label} · {tier.band}</h3>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">{tier.rolePositioning}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--adas-blue)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
                <span>AI 承担角色（不越权）</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-primary)]">{tier.aiRole}</p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--safe-green)]">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>人类不可替代控制点</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-primary)]">{tier.humanCore}</p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--warn-amber)]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>AI 辅助闭环工作流</span>
              </div>
              <ol className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                {tier.hmiWorkflowLoop.map((step) => (
                  <li key={step} className="leading-relaxed">• {step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[var(--adas-blue)]/30 bg-[var(--adas-blue-soft)] p-4 text-xs">
            <span className="font-semibold text-[var(--adas-blue)]">立刻产生价值与建立优势动作：</span>
            <span className="text-[var(--ink-primary)]">{tier.immediateAction}</span>
          </div>
        </div>

        {/* 7 HMI Agents embedded in Feishu Wiki */}
        <div className="cockpit-card mt-6 overflow-hidden rounded-2xl">
          <div className="border-b border-[var(--border-hairline)] px-5 py-3.5">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
              嵌入式 7 类 HMI 智能体协同流水线（把 AI 嵌入状态决策，而非外挂写文案）
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">智能体角色</th>
                  <th className="px-4 py-2.5 font-medium">输入素材</th>
                  <th className="px-4 py-2.5 font-medium">自动化产出物</th>
                  <th className="px-4 py-2.5 font-medium">人类守门责任（裁判权）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {SEVEN_HMI_AGENTS.map((agent) => (
                  <tr key={agent.name} className="hover:bg-[var(--bg-elevated)]/60">
                    <td className="px-4 py-2.5 font-semibold text-[var(--ink-primary)]">{agent.name}</td>
                    <td className="px-4 py-2.5 text-[var(--ink-secondary)]">{agent.input}</td>
                    <td className="px-4 py-2.5 text-[var(--ink-primary)]">{agent.output}</td>
                    <td className="px-4 py-2.5 font-medium text-[var(--safe-green)]">{agent.humanGate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
