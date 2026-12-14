import { useState } from 'react'
import { FileCheck2, Layers3 } from 'lucide-react'
import { EXPERT_GATE_BLOCKS, REWRITTEN_SPEC, type ExpertGateBlock } from '../data/expertAndSalaryData'

export function ExpertTeardownSection() {
  const [activeTab, setActiveTab] = useState<ExpertGateBlock['id']>('missing_actions')
  const currentBlock = EXPERT_GATE_BLOCKS.find((b) => b.id === activeTab) ?? EXPERT_GATE_BLOCKS[0]

  return (
    <section id="expert-spec" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            01 · 需求的深度专家重定义
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            顶尖车企 HMI 架构师会如何先补齐 4 项前提，再重写这份需求
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            普通执行者直接按“把飞书做成好看网页”开工；专家先补全行业未明说的安全隔离、一手原始法规与源码证据、工程校验工具，以及第三方客观证明口径。
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="专家重定义四支柱">
          {EXPERT_GATE_BLOCKS.map((blk) => {
            const active = blk.id === activeTab
            return (
              <button
                key={blk.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(blk.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {blk.tabLabel}
              </button>
            )
          })}
        </div>

        <div className="cockpit-card mt-5 rounded-2xl p-5 sm:p-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h3 className="text-lg font-semibold text-[var(--ink-primary)]">{currentBlock.title}</h3>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">{currentBlock.subtitle}</p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentBlock.items.map((item) => (
              <div
                key={item.code}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
              >
                <div>
                  <div className="font-mono text-[11px] font-semibold text-[var(--adas-blue)]">{item.code}</div>
                  <div className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">{item.name}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">{item.detail}</p>
                </div>
                <div className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] text-[var(--safe-green)]">
                  {item.metricOrRef}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Original vs Rewritten Expert Specification */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="cockpit-card min-w-0 rounded-xl p-5 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--warn-amber)]">
              <Layers3 className="h-4 w-4" aria-hidden="true" />
              <span>原始输入需求（宽泛表述）</span>
            </div>
            <p className="mt-3 break-all rounded-lg bg-[var(--bg-elevated)] p-3 font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">
              {REWRITTEN_SPEC.originalPrompt}
            </p>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              风险点：缺少领域边界、未指定验证准绳、易退化为“把静态笔记复制成卡片网页”。
            </p>
          </div>

          <div className="cockpit-card min-w-0 rounded-xl p-5 lg:col-span-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--safe-green)]">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>{REWRITTEN_SPEC.expertSpecTitle}</span>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-primary)]">
              {REWRITTEN_SPEC.clauses.map((clause) => (
                <li key={clause} className="rounded-lg bg-[var(--bg-elevated)] px-3 py-2">
                  {clause}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
