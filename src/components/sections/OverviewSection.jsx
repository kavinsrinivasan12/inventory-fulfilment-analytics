import { CheckCircle2, Compass } from 'lucide-react'
import overview from '../../content/overview.json'
import SectionHeader from '../ui/SectionHeader'

export default function OverviewSection() {
  return (
    <section id="problem">
      <SectionHeader
        eyebrow="Context"
        title="The Problem"
        icon={Compass}
      />

      <div className="ct-card p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
            {overview.problem}
          </p>

          <ul className="space-y-2.5">
            {overview.objectives.map((obj) => (
              <li
                key={obj}
                className="flex items-start gap-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text)' }}
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <p
          className="mt-5 border-t pt-4 font-mono text-xs"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--primary)',
          }}
        >
          <span className="font-sans font-semibold" style={{ color: 'var(--text)' }}>
            Operation flow:{' '}
          </span>
          {overview.flowLine}
        </p>
      </div>
    </section>
  )
}
