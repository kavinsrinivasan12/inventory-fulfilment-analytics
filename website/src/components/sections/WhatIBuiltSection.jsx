import { ArrowRight } from 'lucide-react'
import siteConfig from '../../content/siteConfig.json'

export default function WhatIBuiltSection() {
  return (
    <section id="what-i-built" aria-label="What I built">
      <div className="grid gap-4 md:grid-cols-3">
        {siteConfig.whatIBuilt.map((card) => (
          <article
            key={card.id}
            className="ct-card flex flex-col justify-between p-5 transition-shadow hover:shadow-md"
          >
            <div>
              <h2 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                {card.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--text)' }}>
                {card.description}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {card.metrics.map((m) => (
                  <li
                    key={m}
                    className="rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--takeaway-bg)',
                      color: 'var(--primary)',
                    }}
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-2">
              <a
                href={card.href}
                className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                style={{ color: 'var(--primary)' }}
              >
                <span>{card.linkText}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
