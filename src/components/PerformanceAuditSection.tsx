import { Cpu } from 'lucide-react'
import { SYSTEM_DIAGNOSTIC_ITEMS } from '../data/strategyAndVerificationData'

export function PerformanceAuditSection() {
  return (
    <section id="system-diagnostic" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            06 · 第一性原理 100x 系统性能极限诊断报告（只读核对，不增资源不改逻辑）
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            基于真实构建与运行数据的四维性能极限诊断
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            从视频码率帧长、React DOM 挂载密度、HMI 规则检查吞吐到双轨静态构建，全部依据本工程实测数据定位瓶颈，并给出无需新增硬件即可获得数量级提升的架构路径。
          </p>
        </div>

        <div className="mt-7 space-y-4">
          {SYSTEM_DIAGNOSTIC_ITEMS.map((diag) => (
            <div key={diag.area} className="cockpit-card rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--adas-blue)]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[var(--ink-primary)]">{diag.area}</h3>
                </div>
                <span className="rounded bg-[var(--safe-green-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--safe-green)]">
                  {diag.expectedGain}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 text-xs md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <div className="font-semibold text-[var(--ink-muted)]">实测基线数据</div>
                  <p className="mt-1 leading-relaxed text-[var(--ink-primary)]">{diag.measuredBaseline}</p>
                </div>
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <div className="font-semibold text-[var(--warn-amber)]">第一性原理真瓶颈</div>
                  <p className="mt-1 leading-relaxed text-[var(--ink-secondary)]">{diag.firstPrincipleBottleneck}</p>
                </div>
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <div className="font-semibold text-[var(--adas-blue)]">零增资源 100x 方案</div>
                  <p className="mt-1 leading-relaxed text-[var(--ink-primary)]">{diag.proposed100xPath}</p>
                </div>
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <div className="font-semibold text-[var(--safe-green)]">可复现验证方法</div>
                  <p className="mt-1 leading-relaxed text-[var(--ink-secondary)]">{diag.verificationMethod}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
