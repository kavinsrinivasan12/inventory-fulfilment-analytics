import { useState } from 'react'
import { BarChart3, Menu, Moon, Sun, X } from 'lucide-react'
import siteConfig from '../../content/siteConfig.json'

export default function Navbar({ activeId, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { project, navItems } = siteConfig

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface) 94%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2.5 focus-visible:outline-2"
          style={{ color: 'var(--ink)' }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg shadow-xs"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--primary-fg)',
            }}
          >
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-heading text-sm font-bold tracking-tight sm:text-base">
            {project.title}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? 'location' : undefined}
                  className="border-b-2 px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderBottomColor: active ? 'var(--primary)' : 'transparent',
                    color: active ? 'var(--primary)' : 'var(--text)',
                  }}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors md:hidden focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <ul className="flex flex-wrap gap-2">
            {navItems.map((item) => {
              const active = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b-2 px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      borderBottomColor: active ? 'var(--primary)' : 'transparent',
                      color: active ? 'var(--primary)' : 'var(--text)',
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
