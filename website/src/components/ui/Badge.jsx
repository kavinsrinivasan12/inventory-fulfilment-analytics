export default function Badge({ children, variant = 'teal' }) {
  const styles = {
    teal: {
      backgroundColor: 'var(--accent-bg)',
      color: 'var(--accent-text)',
      borderColor: 'color-mix(in srgb, var(--accent) 28%, transparent)',
    },
    navy: {
      backgroundColor: 'var(--takeaway-bg)',
      color: 'var(--primary)',
      borderColor: 'color-mix(in srgb, var(--primary) 22%, transparent)',
    },
    warn: {
      backgroundColor: 'var(--warn-bg)',
      color: 'var(--warn)',
      borderColor: 'color-mix(in srgb, var(--warn) 30%, transparent)',
    },
    hero: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      color: '#E2E8F0',
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
  }

  return (
    <span
      className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium"
      style={styles[variant] || styles.teal}
    >
      {children}
    </span>
  )
}
