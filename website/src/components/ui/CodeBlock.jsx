import { useState } from 'react'
import { Highlight, Prism, themes } from 'prism-react-renderer'
import { Check, Copy, WrapText } from 'lucide-react'

if (!Prism.languages.dax) {
  Prism.languages.dax = {
    comment: /--.*|\/\/.*|\/\*[\s\S]*?\*\//,
    string: {
      pattern: /"(?:""|[^"])*"/,
      greedy: true,
    },
    'table-column': {
      pattern: /'[A-Za-z0-9_ ]+'\[[^\]]+\]|\[[^\]]+\]/,
      alias: 'variable',
    },
    function: /\b(?:CALCULATE|DIVIDE|SUM|SUMX|AVERAGE|AVERAGEX|COUNT|DISTINCTCOUNT|COUNTROWS|FILTER|ALL|ALLEXCEPT|RELATED|RELATEDTABLE|USERELATIONSHIP|SWITCH|IF|ISBLANK|NOT|AND|OR|CALENDAR|ADDCOLUMNS|YEAR|MONTH|DAY|FORMAT|DATEDIFF|SUMMARIZE|DISTINCT|DATE|VAR|RETURN|TRUE|FALSE)\b/i,
    keyword: /\b(?:VAR|RETURN|IN|EVALUATE|DEFINE|MEASURE|ORDER|BY|ASC|DESC)\b/i,
    number: /\b\d+(?:\.\d+)?\b/,
    operator: /[=<>!+\-*/&|]+/,
    punctuation: /[(),.;[\]]/,
  }
}

export default function CodeBlock({
  code = '',
  language = 'sql',
  title,
  defaultWrap = false,
}) {
  const [copied, setCopied] = useState(false)
  const [wrap, setWrap] = useState(defaultWrap)

  const normalizedLang = language.toLowerCase()
  const prismLang = Prism.languages[normalizedLang] ? normalizedLang : 'sql'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = code
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <div
      className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border text-slate-100"
      style={{
        backgroundColor: 'var(--code-bg)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: 'rgba(14, 154, 167, 0.2)',
              color: '#5EEAD4',
            }}
          >
            {language}
          </span>
          {title && (
            <span className="max-w-[220px] truncate font-mono text-xs text-slate-300 sm:max-w-md">
              {title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWrap((prev) => !prev)}
            aria-pressed={wrap}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              wrap
                ? 'bg-[#0E9AA7] text-white'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
            title="Toggle line wrap"
          >
            <WrapText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{wrap ? 'Wrapped' : 'Wrap'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors hover:bg-[#0B3C6F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            aria-label={copied ? 'Code copied to clipboard' : 'Copy code to clipboard'}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <Highlight theme={themes.nightOwl} code={code.trimEnd()} language={prismLang}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} custom-scrollbar overflow-x-auto p-4 font-mono text-[13px] leading-relaxed ${
              wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
            }`}
            style={{ ...style, backgroundColor: 'transparent', margin: 0 }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="table-row">
                <span className="table-cell select-none pr-4 text-right text-xs text-slate-500">
                  {i + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  )
}
