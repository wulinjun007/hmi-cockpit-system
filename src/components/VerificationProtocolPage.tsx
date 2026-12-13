import { VERIFICATION_PROTOCOL_PAGE } from '../data/strategyAndVerificationData'

export function VerificationProtocolPage() {
  return (
    <section
      id="verification-page"
      className="bg-[var(--bg-elevated)]/60 py-16 sm:py-20"
      aria-label="最后一页：网站价值、有效性、必要性与数据验证协议"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--safe-green)]">
            10 · CLOSING VERIFICATION PAGE · 终页独立验证协议
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {VERIFICATION_PROTOCOL_PAGE.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            {VERIFICATION_PROTOCOL_PAGE.subtitle}
          </p>
        </div>

        {/* Necessity & Stop/Kill Criteria */}
        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="cockpit-card rounded-2xl p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--adas-blue)]">
              做这个网站的真实必要性边界
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
              {VERIFICATION_PROTOCOL_PAGE.necessityVerdict.whyNecessary}
            </p>
          </div>

          <div className="cockpit-card rounded-2xl border-[var(--alert-red)]/35 p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--alert-red)]">
              明确止损线（Kill / Stop Criteria）
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
              {VERIFICATION_PROTOCOL_PAGE.necessityVerdict.whenToKill}
            </p>
          </div>
        </div>

        {/* Falsifiable Hypotheses */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {VERIFICATION_PROTOCOL_PAGE.hypotheses.map((h) => (
            <div key={h.code} className="cockpit-card rounded-xl p-4 text-xs">
              <div className="font-mono font-semibold text-[var(--adas-blue)]">{h.code}</div>
              <p className="mt-2 leading-relaxed text-[var(--ink-primary)]">{h.statement}</p>
              <div className="mt-3 rounded-lg bg-[var(--bg-elevated)] p-2.5 text-[var(--warn-amber)]">
                证伪条件：{h.falsifyRule}
              </div>
            </div>
          ))}
        </div>

        {/* Quantitative Metrics Matrix */}
        <div className="cockpit-card mt-6 overflow-hidden rounded-2xl">
          <div className="border-b border-[var(--border-hairline)] px-5 py-3.5">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
              四维价值与有效性验证指标矩阵（对照组 vs 目标阈值 vs 采集方式）
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">验证维度</th>
                  <th className="px-4 py-2.5 font-medium">核心观测指标</th>
                  <th className="px-4 py-2.5 font-medium">无网站/传统对照组基线</th>
                  <th className="px-4 py-2.5 font-medium">有效性通过阈值</th>
                  <th className="px-4 py-2.5 font-medium">客观采集方式</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {VERIFICATION_PROTOCOL_PAGE.metricsTable.map((row) => (
                  <tr key={row.dimension} className="hover:bg-[var(--bg-elevated)]/60">
                    <td className="px-4 py-3 font-semibold text-[var(--ink-primary)]">{row.dimension}</td>
                    <td className="px-4 py-3 text-[var(--ink-primary)]">{row.metric}</td>
                    <td className="px-4 py-3 text-[var(--ink-secondary)]">{row.baseline}</td>
                    <td className="px-4 py-3 font-medium text-[var(--safe-green)]">{row.target}</td>
                    <td className="px-4 py-3 text-[var(--ink-secondary)]">{row.collectionMethod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <div>
            智能座舱 HMI 决策知识系统 · 数据源：飞书《主业：HMI-设计知识库》&amp; GitHub API (2026-12-14)
          </div>
          <div className="font-mono">
            Anti-AI-Slop Audited · Dual-Theme (Obsidian Night / Day Cruise)
          </div>
        </footer>
      </div>
    </section>
  )
}
