import { useState } from 'react'
import { ArrowRightCircle, ChevronDown, FileCode2, Lightbulb } from 'lucide-react'
import sqlMetrics from '../../content/sqlMetrics.json'
import { getBusinessMetricSql } from '../../utils/sqlLoader'
import CodeBlock from '../ui/CodeBlock'
import SectionHeader from '../ui/SectionHeader'

export default function SqlMetricsSection() {
  const [activeBlockId, setActiveBlockId] = useState(sqlMetrics.blocks[0].id)
  const [openExtra, setOpenExtra] = useState(false)

  const activeBlock =
    sqlMetrics.blocks.find((b) => b.id === activeBlockId) || sqlMetrics.blocks[0]

  const primarySql = getBusinessMetricSql(
    activeBlock.primaryQuery.startLine,
    activeBlock.primaryQuery.endLine
  )

  const handleTabChange = (id) => {
    setActiveBlockId(id)
    setOpenExtra(false)
  }

  return (
    <section id="sql">
      <SectionHeader
        eyebrow="PostgreSQL"
        title="SQL Analysis"
        description="Four diagnostic blocks pinpointing supplier delays, reorder exposure, carrier OTIF gaps, and scrap losses."
        icon={FileCode2}
      />

      {/* 4 Tabs */}
      <div
        role="tablist"
        aria-label="SQL analysis blocks"
        className="mb-5 flex flex-wrap gap-2"
      >
        {sqlMetrics.blocks.map((block) => {
          const isActive = block.id === activeBlock.id
          return (
            <button
              key={block.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(block.id)}
              className="rounded-[10px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
              style={
                isActive
                  ? {
                      backgroundColor: 'var(--primary)',
                      borderColor: 'var(--primary)',
                      color: 'var(--primary-fg)',
                    }
                  : {
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink)',
                    }
              }
            >
              {block.tabLabel}
            </button>
          )
        })}
      </div>

      <article
        role="tabpanel"
        aria-label={activeBlock.tabLabel}
        className="ct-card space-y-4 p-6"
      >
        <div>
          <p
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Business Question
          </p>
          <h3 className="mt-1 text-base font-bold sm:text-lg" style={{ color: 'var(--ink)' }}>
            {activeBlock.businessQuestion}
          </h3>
        </div>

        <CodeBlock
          code={primarySql}
          language="sql"
          title={activeBlock.primaryQuery.title}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--takeaway-bg)',
              borderColor: 'var(--border)',
            }}
          >
            <div
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--primary)' }}
            >
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>Key Takeaway</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
              {activeBlock.takeaway}
            </p>
          </div>

          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--action-bg)',
              borderColor: 'var(--border)',
            }}
          >
            <div
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--good)' }}
            >
              <ArrowRightCircle className="h-4 w-4" aria-hidden="true" />
              <span>Recommended Action</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
              {activeBlock.action}
            </p>
          </div>
        </div>

        {activeBlock.extraQueries.length > 0 && (
          <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={() => setOpenExtra((prev) => !prev)}
              aria-expanded={openExtra}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--takeaway-bg)',
                borderColor: 'var(--border)',
                color: 'var(--primary)',
              }}
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${openExtra ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
              <span>More queries ({activeBlock.extraQueries.length})</span>
            </button>

            {openExtra && (
              <div className="mt-4 space-y-4">
                {activeBlock.extraQueries.map((extra) => (
                  <CodeBlock
                    key={extra.title}
                    code={getBusinessMetricSql(extra.startLine, extra.endLine)}
                    language="sql"
                    title={extra.title}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </article>
    </section>
  )
}
