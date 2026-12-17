export default function SectionHeader({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-6 space-y-2">
      {eyebrow && (
        <div
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
          style={{
            backgroundColor: 'var(--accent-bg)',
            color: 'var(--accent-text)',
            border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)',
          }}
        >
          {Icon && <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-2xl font-bold sm:text-[1.75rem]" style={{ color: 'var(--ink)' }}>
        {title}
      </h2>
      {description && (
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text)' }}>
          {description}
        </p>
      )}
    </div>
  )
}
