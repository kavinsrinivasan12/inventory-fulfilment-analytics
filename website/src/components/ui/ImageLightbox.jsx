import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { assetUrl } from '../../utils/assetUrl'

export default function ImageLightbox({
  src,
  alt,
  caption,
  className = '',
  frameClassName = '',
  lightSurface = false,
  eager = false,
}) {
  const [open, setOpen] = useState(false)
  const resolvedSrc = assetUrl(src)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <figure
        className={`group flex flex-col overflow-hidden rounded-xl border ${className}`}
        style={{
          backgroundColor: lightSurface ? '#FFFFFF' : 'var(--surface)',
          borderColor: lightSurface ? '#E3E8EF' : 'var(--border)',
          boxShadow: lightSurface
            ? '0 8px 24px rgba(7, 12, 22, 0.22)'
            : '0 1px 2px rgba(11, 31, 58, 0.04)',
        }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`relative flex w-full flex-1 cursor-zoom-in items-center justify-center overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3C6F] ${
            frameClassName || (lightSurface ? 'bg-white' : 'bg-slate-50 dark:bg-slate-950/60')
          }`}
          aria-label={`Zoom image: ${alt}`}
        >
          <img
            src={resolvedSrc}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A]/85 px-3 py-1 text-xs font-medium text-white opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </span>
        </button>

        {caption && (
          <figcaption
            className="flex items-center justify-between gap-3 border-t px-4 py-2.5 text-xs leading-relaxed"
            style={{
              borderColor: lightSurface ? '#E3E8EF' : 'var(--border)',
              color: lightSurface ? '#3B4A5E' : 'var(--text)',
            }}
          >
            <span>{caption}</span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors"
              style={{
                backgroundColor: lightSurface ? '#F0F6FC' : 'var(--takeaway-bg)',
                color: lightSurface ? '#0B3C6F' : 'var(--primary)',
              }}
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Zoom</span>
            </button>
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070C16]/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-xl border p-3 shadow-2xl"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-2 pt-1">
              <p className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {caption || alt}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2"
                style={{
                  backgroundColor: 'var(--takeaway-bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={resolvedSrc}
              alt={alt}
              className="mx-auto max-h-[80vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
