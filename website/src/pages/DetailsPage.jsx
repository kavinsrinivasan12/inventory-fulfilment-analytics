import { ArrowLeft } from 'lucide-react'
import DatasetSection from '../components/sections/DatasetSection'
import SqlSetupSection from '../components/sections/SqlSetupSection'
import PowerBiSetupSection from '../components/sections/PowerBiSetupSection'
import DataModelingSection from '../components/sections/DataModelingSection'
import DaxMeasuresSection from '../components/sections/DaxMeasuresSection'
import N8nSetupSection from '../components/sections/N8nSetupSection'
import ToolsSkillsSection from '../components/sections/ToolsSkillsSection'

const jumpLinks = [
  { id: 'dataset', label: 'Dataset & Tables' },
  { id: 'sql-setup', label: 'SQL Setup' },
  { id: 'powerbi-setup', label: 'Power BI Setup' },
  { id: 'data-modeling', label: 'Data Modeling' },
  { id: 'dax-measures', label: 'DAX Measures' },
  { id: 'n8n-setup', label: 'n8n & ROP SQL' },
  { id: 'tools-skills', label: 'Tools & Skills' },
]

export default function DetailsPage({ onNavigateHome }) {
  return (
    <div className="space-y-14">
      <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/70 to-lavender-100 p-6 shadow-xs sm:p-8 dark:border-indigo-900/70 dark:from-slate-900 dark:via-[#14162E] dark:to-[#191B3A]">
        <button
          type="button"
          onClick={() => onNavigateHome('#hero')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-indigo-800 shadow-xs transition-colors hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Project Summary</span>
        </button>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-indigo-950 sm:text-3xl dark:text-white">
          Full Technical Documentation
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Complete engineering reference: source schema, PostgreSQL setup, Power Query transformations, star-schema model layouts, DAX measures, and n8n ROP trigger setup.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {jumpLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-xl border border-indigo-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-indigo-900 transition-colors hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <DatasetSection />
      <SqlSetupSection />
      <PowerBiSetupSection />
      <DataModelingSection />
      <DaxMeasuresSection />
      <N8nSetupSection />
      <ToolsSkillsSection />
    </div>
  )
}
