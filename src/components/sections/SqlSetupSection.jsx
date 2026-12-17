import { CheckCircle2, Server } from 'lucide-react'
import sqlSetup from '../../content/sqlSetup.json'
import CodeBlock from '../ui/CodeBlock'
import SectionHeader from '../ui/SectionHeader'

export default function SqlSetupSection() {
  return (
    <section id="sql-setup">
      <SectionHeader
        eyebrow="Database Layer"
        title="SQL Setup (Supabase + pgAdmin)"
        description={sqlSetup.intro}
        icon={Server}
      />

      <div className="mb-6 rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <h3 className="text-sm font-bold text-indigo-950 dark:text-white">
          Architecture Rules Followed in PostgreSQL
        </h3>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {sqlSetup.principles.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-xl bg-lavender-50/80 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-6">
        {sqlSetup.steps.map((step) => (
          <article
            key={step.title}
            className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80"
          >
            <h3 className="text-base font-bold text-indigo-950 dark:text-white">
              {step.title}
            </h3>
            <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {step.description}
            </p>
            <CodeBlock code={step.code} language={step.language} title={step.title} />
          </article>
        ))}
      </div>
    </section>
  )
}
