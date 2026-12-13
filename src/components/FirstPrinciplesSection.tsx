import { FIRST_PRINCIPLES_SEVEN } from '../data/strategyAndVerificationData'

export function FirstPrinciplesSection() {
  return (
    <section id="first-principles" className="border-b border-[var(--border-hairline)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--adas-blue)]">
            04 · 第一性原理七问与去冗余行动纲领
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            剥离行业惯例与沉没成本，重构高胜率转型路径
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[var(--ink-secondary)]">
            逐条拆解游戏交互向车载 HMI 转型中最容易照搬的历史习惯，明确哪些工作本身可以直接砍掉，剩下部分何时上自动化工具。
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FIRST_PRINCIPLES_SEVEN.map((item) => (
            <div key={item.id} className="cockpit-card rounded-2xl p-5">
              <div className="font-mono text-xs font-semibold text-[var(--adas-blue)]">Q0{item.id}</div>
              <h3 className="mt-1 text-base font-semibold text-[var(--ink-primary)]">{item.question}</h3>

              <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <span className="font-semibold text-[var(--warn-amber)]">行业惯例/错觉：</span>
                  <span className="text-[var(--ink-secondary)]">{item.industryHabit}</span>
                </div>
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <span className="font-semibold text-[var(--ink-primary)]">底层客观事实：</span>
                  <span className="text-[var(--ink-primary)]">{item.rawTruth}</span>
                </div>
                <div className="rounded-lg border border-[var(--safe-green)]/30 bg-[var(--safe-green-soft)] p-3">
                  <span className="font-semibold text-[var(--safe-green)]">删减与行动决策：</span>
                  <span className="text-[var(--ink-primary)]">{item.cutOrAction}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cockpit-card mt-6 rounded-2xl p-5 sm:p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--safe-green)]">
            核心结论 &amp; 立刻执行动作
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
            优先砍掉 30% 以上与求职直接目标无关的“泛科普收集、4–10 号低优案例与纯装饰 UI”；本周五前定稿 3 套高决策密度 HMI 案例（深蓝 AI Copilot / L2+ NOA 接管 / 快充异常跨端恢复），在成都与重庆同步各投递 5–8 个岗位，以真实约面反馈取代闭门完美主义打磨。
          </p>
        </div>
      </div>
    </section>
  )
}
