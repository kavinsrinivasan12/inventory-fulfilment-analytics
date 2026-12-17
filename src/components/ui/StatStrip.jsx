export default function StatStrip({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900/80"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {item.label}
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300">
            {item.value}
          </p>
          {item.note && (
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {item.note}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
