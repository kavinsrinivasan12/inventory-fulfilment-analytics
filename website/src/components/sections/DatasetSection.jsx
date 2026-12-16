import { Database, GitFork, KeyRound } from 'lucide-react'
import dataset from '../../content/dataset.json'
import Badge from '../ui/Badge'
import SectionHeader from '../ui/SectionHeader'
import StatStrip from '../ui/StatStrip'

export default function DatasetSection() {
  return (
    <section id="dataset">
      <SectionHeader
        eyebrow="Source Data"
        title="Dataset & Relational Summary"
        description={dataset.summary}
        icon={Database}
      />

      <div className="mb-8 space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          Project at a Glance
        </h3>
        <StatStrip items={dataset.statStrip} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dataset.tables.map((table) => (
          <article
            key={table.name}
            className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs transition-shadow hover:shadow-md dark:border-indigo-900/60 dark:bg-slate-900/80"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-mono text-sm font-bold text-indigo-950 dark:text-white">
                    {table.name}
                  </h3>
                  <span className="mt-1 inline-block text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                    {table.type}
                  </span>
                </div>
                <Badge variant="indigo">{table.rows} rows</Badge>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {table.purpose}
              </p>
            </div>

            <div className="mt-4 border-t border-indigo-50 pt-3 dark:border-indigo-950">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                <KeyRound className="h-3 w-3 text-indigo-500" aria-hidden="true" />
                <span>
                  PK: <code className="font-mono font-semibold text-slate-700 dark:text-slate-200">{table.pk}</code>
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {table.columns.map((col) => (
                  <code
                    key={col}
                    className="rounded-md bg-indigo-50/80 px-1.5 py-0.5 font-mono text-[10px] text-indigo-900 dark:bg-slate-800 dark:text-indigo-200"
                  >
                    {col}
                  </code>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Simple ER-style Schema Diagram */}
      <div className="mt-8 rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80">
        <div className="mb-4 flex items-center gap-2">
          <GitFork className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-indigo-950 dark:text-white">
            Entity-Relationship Map (Raw PostgreSQL Schema)
          </h3>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-indigo-100 bg-lavender-50/60 p-4 lg:col-span-7 dark:border-indigo-900/60 dark:bg-slate-950/60">
            <svg
              viewBox="0 0 760 410"
              className="h-auto w-full"
              role="img"
              aria-label="Entity relationship diagram connecting suppliers, products, locations, purchase orders, goods receipts, inventory snapshot, customer orders, fulfilment, and returns"
            >
              <g stroke="#6366F1" strokeWidth="2" opacity="0.75">
                <line x1="175" y1="65" x2="290" y2="65" />
                <line x1="105" y1="100" x2="105" y2="165" />
                <line x1="365" y1="100" x2="290" y2="165" />
                <line x1="185" y1="195" x2="255" y2="195" />
                <line x1="425" y1="195" x2="495" y2="195" />
                <line x1="665" y1="100" x2="665" y2="165" />
                <line x1="435" y1="65" x2="500" y2="165" />
                <line x1="365" y1="100" x2="365" y2="295" />
                <line x1="185" y1="330" x2="260" y2="330" />
                <line x1="450" y1="330" x2="530" y2="330" />
              </g>

              {/* Master row */}
              <g fontFamily="JetBrains Mono, monospace" fontSize="11">
                <rect x="25" y="30" width="150" height="70" rx="12" fill="#4F46E5" />
                <text x="40" y="58" fill="#FFFFFF" fontWeight="700">suppliers (5)</text>
                <text x="40" y="78" fill="#E0E7FF" fontSize="10">PK: supplier_id</text>

                <rect x="290" y="30" width="150" height="70" rx="12" fill="#4F46E5" />
                <text x="305" y="58" fill="#FFFFFF" fontWeight="700">products (10)</text>
                <text x="305" y="78" fill="#E0E7FF" fontSize="10">PK: sku</text>

                <rect x="580" y="30" width="155" height="70" rx="12" fill="#4F46E5" />
                <text x="595" y="58" fill="#FFFFFF" fontWeight="700">locations (20)</text>
                <text x="595" y="78" fill="#E0E7FF" fontSize="10">PK: location_id</text>

                {/* Middle Inbound & Inventory row */}
                <rect x="25" y="165" width="160" height="70" rx="12" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
                <text x="38" y="193" fill="#1E1B4B" fontWeight="700">purchase_orders</text>
                <text x="38" y="213" fill="#4F46E5" fontSize="10">24 rows • po_id</text>

                <rect x="255" y="165" width="170" height="70" rx="12" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
                <text x="268" y="193" fill="#1E1B4B" fontWeight="700">goods_receipts</text>
                <text x="268" y="213" fill="#4F46E5" fontSize="10">21 rows • grn_id</text>

                <rect x="495" y="165" width="240" height="70" rx="12" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
                <text x="510" y="193" fill="#1E1B4B" fontWeight="700">inventory_snapshot</text>
                <text x="510" y="213" fill="#4F46E5" fontSize="10">20 rows • (date, sku, loc)</text>

                {/* Bottom Outbound & Returns row */}
                <rect x="25" y="295" width="160" height="75" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
                <text x="38" y="325" fill="#1E1B4B" fontWeight="700">customer_orders</text>
                <text x="38" y="345" fill="#4F46E5" fontSize="10">230 rows • order_id</text>

                <rect x="260" y="295" width="190" height="75" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
                <text x="275" y="325" fill="#1E1B4B" fontWeight="700">fulfilment</text>
                <text x="275" y="345" fill="#4F46E5" fontSize="10">230 rows • 1:1 order_id</text>

                <rect x="530" y="295" width="205" height="75" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
                <text x="545" y="325" fill="#1E1B4B" fontWeight="700">returns</text>
                <text x="545" y="345" fill="#E11D48" fontSize="10">22 rows • return_id</text>
              </g>
            </svg>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              Foreign Key Join Paths
            </h4>
            <ul className="space-y-2 text-xs">
              {dataset.erRelations.map((rel) => (
                <li
                  key={`${rel.from}-${rel.to}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-indigo-100/80 bg-indigo-50/40 px-3 py-2 dark:border-indigo-900/60 dark:bg-slate-950/60"
                >
                  <span className="min-w-0 break-all font-mono text-[11px] text-slate-700 dark:text-slate-200">
                    {rel.from} → {rel.to}
                  </span>
                  <span className="shrink-0 rounded-md bg-indigo-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                    {rel.cardinality}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
