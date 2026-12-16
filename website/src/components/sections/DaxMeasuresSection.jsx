import { useMemo, useState } from 'react'
import { Calculator, Search } from 'lucide-react'
import daxData from '../../content/daxMeasures.json'
import Badge from '../ui/Badge'
import CodeBlock from '../ui/CodeBlock'
import SectionHeader from '../ui/SectionHeader'

export default function DaxMeasuresSection() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return daxData.measures.filter((m) => {
      const matchesCat = selectedCategory === 'All' || m.category === selectedCategory
      const matchesSearch =
        !query ||
        m.name.toLowerCase().includes(query) ||
        m.purpose.toLowerCase().includes(query) ||
        m.dax.toLowerCase().includes(query) ||
        m.notes.toLowerCase().includes(query)
      return matchesCat && matchesSearch
    })
  }, [search, selectedCategory])

  return (
    <section id="dax-measures">
      <SectionHeader
        eyebrow="Business Logic"
        title="Full DAX Measures List"
        description="Searchable and filterable catalog of DAX measures grouped by analytical theme."
        icon={Calculator}
      />

      {/* Search & Category Filters */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-indigo-900/60 dark:bg-slate-900/80">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="dax-search" className="sr-only">
            Search DAX measures
          </label>
          <input
            id="dax-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search measure name, formula, or note..."
            className="w-full rounded-xl border border-indigo-100 bg-lavender-50/60 py-2 pl-9 pr-3 text-xs text-indigo-950 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-indigo-900 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter DAX measures by theme">
          {daxData.categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-indigo-100 bg-white p-8 text-center text-sm text-slate-500 dark:border-indigo-900/60 dark:bg-slate-900/80 dark:text-slate-400">
          No measures match "{search}". Clear your search or switch theme filter.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((measure) => (
            <article
              key={measure.id}
              className="flex min-w-0 flex-col justify-between space-y-3 rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-indigo-950 dark:text-white">
                    {measure.name}
                  </h3>
                  <Badge variant="indigo">{measure.category}</Badge>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {measure.purpose}
                </p>
              </div>

              <CodeBlock code={measure.dax} language="dax" title={measure.name} defaultWrap />

              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Notes: </span>
                {measure.notes}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
