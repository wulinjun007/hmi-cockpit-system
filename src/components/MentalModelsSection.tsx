import { useState } from 'react'
import { MENTAL_MODEL_AUDITS, type MentalModelAuditItem } from '../data/strategyAndVerificationData'

export function MentalModelsSection() {
  const [catFilter, setCatFilter] = useState<'全部' | MentalModelAuditItem['category']>('全部')
  const items =
    catFilter === '全部'
      ? MENTAL_MODEL_AUDITS
      : MENTAL_MODEL_AUDITS.filter((m) => m.category === catFilter)

  return (
    <section id="mental-models" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
              08 · 核心思维模型全量核对（20 底层 + 4 车规补充）
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              用 24 项思维模型双向校准网站方向与座舱安全边界
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
              通用 20 条认知模型负责战略与求职反脆弱；针对汽车人因工程缺失，显式补齐 Wickens 多资源理论、Endsley 三级态势感知、瑞士奶酪安全防线与 SAE J3016 控制权移交模型。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['全部', '底层20模型', '车规补充模型'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  catFilter === cat
                    ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="cockpit-card flex flex-col justify-between rounded-xl p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    #{String(item.id).padStart(2, '0')} · {item.category}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                      item.auditVerdict === '已强落地'
                        ? 'bg-[var(--safe-green-soft)] text-[var(--safe-green)]'
                        : item.auditVerdict === '已修正补全'
                          ? 'bg-[var(--adas-blue-soft)] text-[var(--adas-blue)]'
                          : 'bg-[var(--warn-amber-soft)] text-[var(--warn-amber)]'
                    }`}
                  >
                    {item.auditVerdict}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">{item.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.howAppliedToSite}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
