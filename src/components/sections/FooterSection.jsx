import { ExternalLink, Github, Globe, Linkedin } from 'lucide-react'
import siteConfig from '../../content/siteConfig.json'

export default function FooterSection() {
  const { author, project, links } = siteConfig

  return (
    <footer
      className="mt-16 border-t py-10"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-heading text-base font-bold" style={{ color: 'var(--ink)' }}>
            {project.title}
          </p>
          <p className="text-sm" style={{ color: 'var(--text)' }}>
            {author.name} • {author.role} • {author.city}
          </p>
          <p className="text-xs" style={{ color: 'var(--text)' }}>
            {project.dataContext}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={links.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ct-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>

          <a
            href={links.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ct-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Portfolio</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={links.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ct-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
