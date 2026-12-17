import { useMemo } from 'react'
import siteConfig from './content/siteConfig.json'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useTheme } from './hooks/useTheme'
import BackToTop from './components/layout/BackToTop'
import Navbar from './components/layout/Navbar'
import DashboardGallerySection from './components/sections/DashboardGallerySection'
import FooterSection from './components/sections/FooterSection'
import HeroSection from './components/sections/HeroSection'
import KeyResultsStrip from './components/sections/KeyResultsStrip'
import N8nWorkflowSection from './components/sections/N8nWorkflowSection'
import OverviewSection from './components/sections/OverviewSection'
import SqlMetricsSection from './components/sections/SqlMetricsSection'
import TakeawaysSection from './components/sections/TakeawaysSection'
import WhatIBuiltSection from './components/sections/WhatIBuiltSection'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const sectionIds = useMemo(() => siteConfig.navItems.map((s) => s.id), [])
  const activeId = useScrollSpy(sectionIds)

  return (
    <div className="min-h-screen">
      <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
        <HeroSection />
        <KeyResultsStrip />
        <OverviewSection />
        <WhatIBuiltSection />
        <SqlMetricsSection />
        <DashboardGallerySection />
        <N8nWorkflowSection />
        <TakeawaysSection />
      </main>

      <FooterSection />
      <BackToTop />
    </div>
  )
}
