import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { CockpitSimulatorSection } from './components/CockpitSimulatorSection'
import { ExpertTeardownSection } from './components/ExpertTeardownSection'
import { FirstPrinciplesSection } from './components/FirstPrinciplesSection'
import { HeroSection } from './components/HeroSection'
import { KnowledgeArchitectureSection } from './components/KnowledgeArchitectureSection'
import { MentalModelsSection } from './components/MentalModelsSection'
import { PerformanceAuditSection } from './components/PerformanceAuditSection'
import { RiskGuardrailSection } from './components/RiskGuardrailSection'
import { SalaryLensSection } from './components/SalaryLensSection'
import { TopNav } from './components/TopNav'
import { VerificationProtocolPage } from './components/VerificationProtocolPage'
import { WorkbenchShowcaseSection } from './components/WorkbenchShowcaseSection'

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
        <TopNav
          theme={theme}
          onToggleTheme={() => setTheme((cur) => (cur === 'dark' ? 'light' : 'dark'))}
        />
        <main>
          <HeroSection />
          <CockpitSimulatorSection />
          <ExpertTeardownSection />
          <KnowledgeArchitectureSection />
          <SalaryLensSection />
          <WorkbenchShowcaseSection />
          <FirstPrinciplesSection />
          <MentalModelsSection />
          <RiskGuardrailSection />
          <PerformanceAuditSection />
          <VerificationProtocolPage />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
