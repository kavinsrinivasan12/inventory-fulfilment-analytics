import { CheckCircle2, Clock, DatabaseZap } from 'lucide-react'
import n8nData from '../../content/n8nAutomation.json'
import { getFullReorderTriggerSql } from '../../utils/sqlLoader'
import CodeBlock from '../ui/CodeBlock'
import SectionHeader from '../ui/SectionHeader'

export default function N8nSetupSection() {
  const fullSql = getFullReorderTriggerSql()

  return (
    <section id="n8n-setup">
      <SectionHeader
        eyebrow="Replenishment Automation"
        title="n8n Setup, Prerequisites & ROP SQL"
        description="Prerequisites, workflow configuration steps, Asia/Kolkata timezone setting, and full reorder_trigger.sql script."
        icon={DatabaseZap}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
          <h3 className="text-base font-bold text-indigo-950 dark:text-white">
            Prerequisites
          </h3>
          <ul className="mt-3 space-y-2.5">
            {n8nData.prerequisites.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs text-indigo-900 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>{n8nData.timezoneNote}</span>
          </div>
        </article>

        <article className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
          <h3 className="text-base font-bold text-indigo-950 dark:text-white">
            Setup &amp; Publishing Steps
          </h3>
          <ol className="mt-3 space-y-2.5">
            {n8nData.setupSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-100 font-mono text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>

      <div className="mt-6 rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <h3 className="text-base font-bold text-indigo-950 dark:text-white">
          Full reorder_trigger.sql
        </h3>
        <p className="mt-1 mb-4 text-xs text-slate-600 dark:text-slate-300">
          Computes 30-day demand mean and standard deviation, dynamic safety stock (~95% service level), open PO inventory position, and the 3-day deduplicated alert queue.
        </p>

        <CodeBlock
          code={fullSql}
          language="sql"
          title="reorder_trigger.sql"
        />
      </div>
    </section>
  )
}
