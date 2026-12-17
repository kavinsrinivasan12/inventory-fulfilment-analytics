import { useState } from 'react'
import { LayoutDashboard, Network } from 'lucide-react'
import dashboardData from '../../content/dashboard.json'
import ImageLightbox from '../ui/ImageLightbox'
import SectionHeader from '../ui/SectionHeader'

export default function DashboardGallerySection() {
  const [activePageId, setActivePageId] = useState(dashboardData.pages[0].id)
  const [activeModelId, setActiveModelId] = useState(
    dashboardData.dataModeling.categories[0].id
  )

  const currentPage =
    dashboardData.pages.find((p) => p.id === activePageId) || dashboardData.pages[0]

  const currentModel =
    dashboardData.dataModeling.categories.find((c) => c.id === activeModelId) ||
    dashboardData.dataModeling.categories[0]

  return (
    <section id="powerbi" className="space-y-14">
      <div>
        <SectionHeader
          eyebrow="Power BI"
          title="Power BI Dashboard"
          description="Interactive 3-page report backed by a star-schema semantic model and role-playing date dimensions."
          icon={LayoutDashboard}
        />

        {/* Dashboard Page Tabs */}
        <div role="tablist" aria-label="Power BI dashboard pages" className="mb-5 flex flex-wrap gap-2">
          {dashboardData.pages.map((page) => {
            const isActive = page.id === currentPage.id
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePageId(page.id)}
                className="rounded-[10px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--primary)',
                        borderColor: 'var(--primary)',
                        color: 'var(--primary-fg)',
                      }
                    : {
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink)',
                      }
                }
              >
                {page.tabLabel}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={currentPage.title}
          className="ct-card space-y-4 p-5 sm:p-6"
        >
          <ImageLightbox
            src={currentPage.image}
            alt={currentPage.alt}
            caption={currentPage.title}
          />

          <div className="space-y-1 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
            {currentPage.summaryLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Data Modeling in Power BI */}
      <div>
        <SectionHeader
          eyebrow="Data Modeling"
          title="Data Modeling in Power BI"
          description={dashboardData.dataModeling.description}
          icon={Network}
        />

        {/* 5 Category Tabs */}
        <div role="tablist" aria-label="Power BI data modeling views" className="mb-5 flex flex-wrap gap-2">
          {dashboardData.dataModeling.categories.map((cat) => {
            const isActive = cat.id === currentModel.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveModelId(cat.id)}
                className="rounded-[10px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--primary)',
                        borderColor: 'var(--primary)',
                        color: 'var(--primary-fg)',
                      }
                    : {
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink)',
                      }
                }
              >
                {cat.tabLabel}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={currentModel.title}
          className="ct-card space-y-4 p-5 sm:p-6"
        >
          <ImageLightbox
            src={currentModel.image}
            alt={currentModel.alt}
            caption={currentModel.title}
          />

          <div className="space-y-1 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
            {currentModel.summaryLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
