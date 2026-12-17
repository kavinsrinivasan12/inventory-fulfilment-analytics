import { ArrowRight, Download, Workflow } from 'lucide-react'
import n8nData from '../../content/n8nAutomation.json'
import { assetUrl } from '../../utils/assetUrl'
import ImageLightbox from '../ui/ImageLightbox'
import SectionHeader from '../ui/SectionHeader'

export default function N8nWorkflowSection() {
  return (
    <section id="automation">
      <SectionHeader
        eyebrow="n8n + Gemini + Gmail"
        title="n8n Automation"
        icon={Workflow}
      />

      <div className="ct-card space-y-6 p-6">
        {/* 5-node clean horizontal flow */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="custom-scrollbar flex flex-1 items-center gap-2 overflow-x-auto pb-1">
            {n8nData.nodes.map((node, idx) => (
              <div key={node.name} className="flex items-center gap-2">
                <div
                  className="shrink-0 rounded-xl border px-3 py-2"
                  style={{
                    backgroundColor: 'var(--takeaway-bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <p className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
                    {node.name}
                  </p>
                  <p className="font-mono text-[10px]" style={{ color: 'var(--accent-text)' }}>
                    {node.type}
                  </p>
                </div>
                {idx < n8nData.nodes.length - 1 && (
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          <a
            href={assetUrl('downloads/workflow.json')}
            download="workflow.json"
            className="ct-btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download workflow.json</span>
          </a>
        </div>

        {/* Canvas and Email Screenshots side by side (equal height, full crispness) */}
        <div className="grid items-stretch gap-5 md:grid-cols-2">
          <div className="min-w-0">
            <ImageLightbox
              src={n8nData.screenshots.canvas.image}
              alt={n8nData.screenshots.canvas.alt}
              caption={n8nData.screenshots.canvas.caption}
              className="h-full"
              frameClassName="bg-[#181818] md:h-80"
            />
          </div>
          <div className="min-w-0">
            <ImageLightbox
              src={n8nData.screenshots.email.image}
              alt={n8nData.screenshots.email.alt}
              caption={n8nData.screenshots.email.caption}
              className="h-full"
              frameClassName="bg-white md:h-80"
            />
          </div>
        </div>

        {/* 3 short sentences */}
        <div
          className="space-y-1.5 border-t pt-4 text-sm leading-relaxed"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          {n8nData.summarySentences.map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
