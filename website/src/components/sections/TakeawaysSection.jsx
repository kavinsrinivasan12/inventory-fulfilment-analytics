import { ArrowRightCircle, ClipboardCheck, Lightbulb } from 'lucide-react'
import sqlMetrics from '../../content/sqlMetrics.json'
import Badge from '../ui/Badge'
import SectionHeader from '../ui/SectionHeader'

export default function TakeawaysSection() {
  return (
    <section id="takeaways">
      <SectionHeader
        eyebrow="Summary"
        title="Key Takeaways and Actions"
        icon={ClipboardCheck}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {sqlMetrics.shortTakeaways.map((item) => (
          <article key={item.area} className="ct-card flex flex-col gap-3 p-5">
            <div>
              <Badge variant="teal">{item.area}</Badge>
            </div>

            <div
              className="rounded-lg border p-3.5"
              style={{
                backgroundColor: 'var(--takeaway-bg)',
                borderColor: 'var(--border)',
              }}
            >
              <div
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--primary)' }}
              >
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Takeaway</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                {item.takeaway}
              </p>
            </div>

            <div
              className="rounded-lg border p-3.5"
              style={{
                backgroundColor: 'var(--action-bg)',
                borderColor: 'var(--border)',
              }}
            >
              <div
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--good)' }}
              >
                <ArrowRightCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Action</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                {item.action}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
