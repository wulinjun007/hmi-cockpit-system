import { useState } from 'react'
import {
  COCKPIT_SCREEN_ROLES,
  EXTRA_OEM_MATRIX,
  HMI_VS_APP_MATRIX,
  KNOWLEDGE_LAYERS,
  OEM_BENCHMARKS,
} from '../data/hmiCockpitData'

const MEDIA_BASE = import.meta.env.BASE_URL

export function KnowledgeArchitectureSection() {
  const [selectedOemId, setSelectedOemId] = useState(OEM_BENCHMARKS[0].id)
  const activeOem = OEM_BENCHMARKS.find((o) => o.id === selectedOemId) ?? OEM_BENCHMARKS[0]

  return (
    <section id="architecture" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            Feishu Wiki 6-Layer Decision Architecture &amp; 11 OEM Benchmarks
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            六层决策知识库底座与 11 家车企座舱实体拆解
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            将飞书知识库 23 个节点从“按模块收藏笔记”重构为自上而下的六层决策调用链，并把深蓝/长安、特斯拉、奔驰、宝马、保时捷等实车交互证据直接映射到作品集切口。
          </p>
        </div>

        {/* 6-Layer Knowledge Base */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_LAYERS.map((layer) => (
            <div key={layer.layerId} className="cockpit-card flex flex-col justify-between rounded-xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[var(--adas-blue-soft)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--adas-blue)]">
                    {layer.layerId}
                  </span>
                  <span className="truncate text-[11px] text-[var(--ink-muted)]">{layer.wikiSource}</span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-[var(--ink-primary)]">{layer.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">{layer.coreQuestion}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {layer.artifacts.map((art) => (
                    <span
                      key={art}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                    >
                      {art}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-primary)]">
                铁律：{layer.keyRule}
              </div>
            </div>
          ))}
        </div>

        {/* Embedded Feishu Reference Tables (Untruncated Sync) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="cockpit-card min-w-0 overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-hairline)] px-5 py-3.5">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                飞书原表同步 · HMI 与普通 App UI 的七维硬性差异
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">维度</th>
                    <th className="px-4 py-2.5 font-medium">普通 App</th>
                    <th className="px-4 py-2.5 font-medium">车载 HMI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {HMI_VS_APP_MATRIX.map((row) => (
                    <tr key={row.dimension} className="hover:bg-[var(--bg-elevated)]/60">
                      <td className="px-4 py-2.5 font-semibold text-[var(--ink-primary)]">{row.dimension}</td>
                      <td className="px-4 py-2.5 text-[var(--ink-secondary)]">{row.normalApp}</td>
                      <td className="px-4 py-2.5 font-medium text-[var(--adas-blue)]">{row.vehicleHmi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="cockpit-card min-w-0 overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border-hairline)] px-5 py-3.5">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                飞书原表同步 · 智能座舱六类屏幕职责分工矩阵
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">屏幕载体</th>
                    <th className="px-4 py-2.5 font-medium">核心作用</th>
                    <th className="px-4 py-2.5 font-medium">设计重点</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {COCKPIT_SCREEN_ROLES.map((row) => (
                    <tr key={row.screen} className="hover:bg-[var(--bg-elevated)]/60">
                      <td className="px-4 py-2.5 font-semibold text-[var(--ink-primary)]">{row.screen}</td>
                      <td className="px-4 py-2.5 text-[var(--ink-secondary)]">{row.role}</td>
                      <td className="px-4 py-2.5 text-[var(--safe-green)]">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Interactive OEM Real-Photo Benchmark Explorer */}
        <div className="cockpit-card mt-8 overflow-hidden rounded-2xl">
          <div className="border-b border-[var(--border-hairline)] px-5 py-4">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                  实车座舱竞品拆解矩阵（附 Wikimedia Commons / 本地归档实拍）
                </h3>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  同时记录标杆长处与量产短板，避免盲目抄外观导致的证实偏差。
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="车企竞品切换">
                {OEM_BENCHMARKS.map((oem) => {
                  const active = oem.id === selectedOemId
                  return (
                    <button
                      key={oem.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedOemId(oem.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[var(--adas-blue)] bg-[var(--adas-blue-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {oem.brand}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                <img
                  src={`${MEDIA_BASE}${activeOem.photoPath.replace(/^\//, '')}`}
                  alt={activeOem.photoCaption}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-2 text-xs text-[var(--ink-muted)]">{activeOem.photoCaption}</div>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-lg font-semibold text-[var(--ink-primary)]">{activeOem.brand}</span>
                <span className="rounded bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--adas-blue)]">
                  {activeOem.systemName}
                </span>
              </div>

              <div className="rounded-lg bg-[var(--bg-elevated)] p-3 text-xs">
                <div className="font-semibold text-[var(--ink-muted)]">多屏物理布局</div>
                <div className="mt-1 text-[var(--ink-primary)]">{activeOem.screenLayout}</div>
              </div>

              <div className="rounded-lg border border-[var(--safe-green)]/30 bg-[var(--safe-green-soft)] p-3 text-xs">
                <div className="font-semibold text-[var(--safe-green)]">核心架构优势</div>
                <div className="mt-1 leading-relaxed text-[var(--ink-primary)]">{activeOem.coreStrength}</div>
              </div>

              <div className="rounded-lg border border-[var(--warn-amber)]/30 bg-[var(--warn-amber-soft)] p-3 text-xs">
                <div className="font-semibold text-[var(--warn-amber)]">已知短板与量产妥协（反证检查）</div>
                <div className="mt-1 leading-relaxed text-[var(--ink-primary)]">{activeOem.knownTradeoff}</div>
              </div>

              <div className="rounded-lg border border-[var(--adas-blue)]/30 bg-[var(--adas-blue-soft)] p-3 text-xs">
                <div className="font-semibold text-[var(--adas-blue)]">作品集直接转化动作</div>
                <div className="mt-1 leading-relaxed text-[var(--ink-primary)]">{activeOem.portfolioTakeaway}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRA_OEM_MATRIX.map((row) => (
              <div key={row.brand} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
                <span className="font-semibold text-[var(--ink-primary)]">{row.brand}：</span>
                <span className="text-[var(--ink-secondary)]">{row.focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
