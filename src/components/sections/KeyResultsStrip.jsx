import siteConfig from '../../content/siteConfig.json'

export default function KeyResultsStrip() {
  return (
    <section aria-label="Key project results" className="-mt-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {siteConfig.keyResults.map((stat) => (
          <div
            key={stat.label}
            className="ct-card border-t-[3px] p-4 sm:p-5"
            style={{ borderTopColor: 'var(--accent)' }}
          >
            <p
              className="font-heading text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--primary)' }}
            >
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium sm:text-sm" style={{ color: 'var(--text)' }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
