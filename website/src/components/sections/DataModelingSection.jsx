import { useState } from 'react'
import { Network, Table2 } from 'lucide-react'
import dataModel from '../../content/dataModel.json'
import Badge from '../ui/Badge'
import CodeBlock from '../ui/CodeBlock'
import ImageLightbox from '../ui/ImageLightbox'
import SectionHeader from '../ui/SectionHeader'

export default function DataModelingSection() {
  const [activeModelTab, setActiveModelTab] = useState(dataModel.modelViews[0].id)
  const currentView =
    dataModel.modelViews.find((v) => v.id === activeModelTab) || dataModel.modelViews[0]

  return (
    <section id="data-modeling">
      <SectionHeader
        eyebrow="Semantic Layer"
        title="Full Data Modeling & Relationships"
        description={dataModel.starSchemaIntro}
        icon={Network}
      />

      {/* DAX Dimension Tables */}
      <div className="mb-8 space-y-4">
        <h3 className="text-base font-bold text-indigo-950 dark:text-white">
          Dimension Tables Created in DAX
        </h3>
        <div className="grid gap-4 lg:grid-cols-2">
          {dataModel.daxDimensions.map((dim) => (
            <article
              key={dim.name}
              className="flex min-w-0 flex-col justify-between space-y-3 rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    {dim.name}
                  </h4>
                  <Badge variant="indigo">DAX Table</Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {dim.purpose}
                </p>
              </div>
              <CodeBlock code={dim.code} language="dax" title={`${dim.name}.dax`} />
            </article>
          ))}
        </div>
      </div>

      {/* Model View Layouts Gallery */}
      <div className="mb-8 rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h3 className="text-base font-bold text-indigo-950 dark:text-white">
            Power BI Model View Layouts
          </h3>
          <div role="tablist" aria-label="Model view layouts" className="flex flex-wrap gap-1.5">
            {dataModel.modelViews.map((view) => {
              const isActive = view.id === currentView.id
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveModelTab(view.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {view.label}
                </button>
              )
            })}
          </div>
        </div>

        <ImageLightbox
          src={currentView.image}
          alt={currentView.alt}
          caption={currentView.caption}
        />
      </div>

      {/* Relationships Table */}
      <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <div className="mb-4 flex items-center gap-2">
          <Table2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-indigo-950 dark:text-white">
            Model Relationships (Active vs Inactive Role-Playing Dates)
          </h3>
        </div>

        <div className="custom-scrollbar overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-indigo-100 bg-lavender-50/80 text-indigo-950 dark:border-indigo-900/60 dark:bg-slate-950 dark:text-indigo-200">
                <th className="rounded-tl-xl px-4 py-3 font-semibold">From (One Side)</th>
                <th className="px-4 py-3 font-semibold">To (Many Side)</th>
                <th className="px-4 py-3 font-semibold">Cardinality</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="rounded-tr-xl px-4 py-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-50 dark:divide-indigo-950">
              {dataModel.relationships.map((rel) => (
                <tr key={`${rel.from}-${rel.to}`} className="hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30">
                  <td className="px-4 py-2.5 font-mono text-slate-800 dark:text-slate-200">
                    {rel.from}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-slate-800 dark:text-slate-200">
                    {rel.to}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-indigo-700 dark:text-indigo-300">
                    {rel.cardinality}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        rel.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {rel.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                    {rel.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
