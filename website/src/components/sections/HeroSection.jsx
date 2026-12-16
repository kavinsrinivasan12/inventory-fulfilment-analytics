import { BarChart3, ExternalLink, Github } from 'lucide-react'
import siteConfig from '../../content/siteConfig.json'
import Badge from '../ui/Badge'
import ImageLightbox from '../ui/ImageLightbox'

export default function HeroSection() {
  const { project, author, links } = siteConfig
  const isExternalDashboard = Boolean(
    links.liveDashboardUrl && /^https?:\/\//i.test(links.liveDashboardUrl)
  )

  return (
    <section
      id="hero"
      className="rounded-xl border border-[#1E293B] p-6 shadow-sm sm:p-8"
      style={{ background: 'var(--hero-bg)' }}
    >
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="space-y-2">
            <h1
              className="text-3xl font-bold sm:text-4xl lg:leading-[1.12]"
              style={{ color: '#FFFFFF' }}
            >
              {project.title}
            </h1>
            <p
              className="text-base font-semibold sm:text-lg"
              style={{ color: 'var(--hero-tagline)' }}
            >
              {project.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-200">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.heroBadges.map((badge) => (
              <Badge key={badge} variant="hero">
                {badge}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={isExternalDashboard ? links.liveDashboardUrl : '#powerbi'}
              target={isExternalDashboard ? '_blank' : undefined}
              rel={isExternalDashboard ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/25 bg-[#0B3C6F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#13508F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>View Dashboard</span>
              {isExternalDashboard ? (
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              ) : (
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              )}
            </a>

            <a
              href={links.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#0B3C6F] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-xs transition-colors hover:bg-[#F0F6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repo</span>
            </a>
          </div>

          <p className="text-xs text-slate-300">
            By <span className="font-semibold text-white">{author.name}</span> •{' '}
            {author.role} • {author.city}
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <ImageLightbox
            src="images/executive-summary.png"
            alt="Power BI Executive Summary dashboard showing 62.5% OTIF, 97.7% Supplier Fill Rate, 6.9% Return Rate, ₹46,100 Scrap Cost Loss, and 3 SKUs Below ROP"
            caption="Power BI Executive Summary (01 Oct – 30 Nov 2026)"
            lightSurface
            eager
          />
        </div>
      </div>
    </section>
  )
}
