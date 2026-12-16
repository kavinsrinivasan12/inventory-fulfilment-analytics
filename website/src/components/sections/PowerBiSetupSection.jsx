import { Download, LayoutTemplate, Palette, SlidersHorizontal } from 'lucide-react'
import powerbiSetup from '../../content/powerbiSetup.json'
import { assetUrl } from '../../utils/assetUrl'
import SectionHeader from '../ui/SectionHeader'

export default function PowerBiSetupSection() {
  return (
    <section id="powerbi-setup">
      <SectionHeader
        eyebrow="BI Preparation"
        title="Power BI Setup & Power Query Steps"
        description={powerbiSetup.intro}
        icon={SlidersHorizontal}
      />

      <div className="mb-6 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-5 text-sm text-indigo-950 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-100">
        <span className="font-bold">Data Ingestion: </span>
        {powerbiSetup.importNotes}
      </div>

      {/* 5 Power Query Steps */}
      <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <h3 className="text-base font-bold text-indigo-950 dark:text-white">
          Power Query Transformations
        </h3>
        <div className="mt-4 space-y-3">
          {powerbiSetup.powerQuerySteps.map((step, idx) => (
            <div
              key={step.title}
              className="flex items-start gap-3.5 rounded-2xl border border-indigo-100/80 bg-lavender-50/60 p-4 dark:border-indigo-900/60 dark:bg-slate-950/60"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-indigo-600 font-mono text-xs font-bold text-white">
                {idx + 1}
              </span>
              <div>
                <h4 className="text-sm font-bold text-indigo-950 dark:text-white">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Theme Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
          <div>
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
              <Palette className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-bold text-indigo-950 dark:text-white">
                {powerbiSetup.theme.name}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {powerbiSetup.theme.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['#4F46E5', '#6366F1', '#818CF8', '#F6F5FE', '#1E1B4B'].map((hex) => (
                <span
                  key={hex}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                >
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  {hex}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <a
              href={assetUrl(powerbiSetup.theme.downloadPath)}
              download="soft-indigo-theme.json"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Soft Indigo Theme (.json)</span>
            </a>
          </div>
        </article>

        {/* Page Layout Approach */}
        <article className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
            <LayoutTemplate className="h-5 w-5" aria-hidden="true" />
            <h3 className="text-base font-bold text-indigo-950 dark:text-white">
              Report Page Layout Approach
            </h3>
          </div>
          <ul className="mt-3 space-y-2.5">
            {powerbiSetup.pageLayoutApproach.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
