import { Gauge, Moon, Sun } from 'lucide-react'

interface TopNavProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

const NAV_ITEMS = [
  { href: '#simulator', label: '座舱仿真' },
  { href: '#expert-spec', label: '专家重定义' },
  { href: '#architecture', label: '六层知识库' },
  { href: '#salary-lens', label: '分层工作流' },
  { href: '#workbenches', label: '20工作台' },
  { href: '#first-principles', label: '第一性原理' },
  { href: '#mental-models', label: '思维审计' },
  { href: '#risk-guardrails', label: '20项避坑' },
  { href: '#system-diagnostic', label: '性能极限' },
  { href: '#verification-page', label: '终页验证' },
]

export function TopNav({ theme, onToggleTheme }: TopNavProps) {
  return (
    <header className="cockpit-glass sticky top-0 z-50 border-b border-[var(--border-hairline)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--adas-blue-soft)] text-[var(--adas-blue)]">
            <Gauge className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>HMI · 决策知识系统</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 overflow-x-auto lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换为日间巡航模式' : '切换为夜间座舱模式'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--adas-blue)]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--warn-amber)]" aria-hidden="true" />
                <span>日间巡航</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--adas-blue)]" aria-hidden="true" />
                <span>夜间座舱</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
