import Link from 'next/link'
import type { ReactNode } from 'react'

// Renders simple markdown: ## / ### headings, - and 1. lists, **bold**, [text](url), paragraphs.
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('**')) {
      out.push(<strong key={`${keyBase}-${i++}`} className="font-semibold text-charcoal">{tok.slice(2, -2)}</strong>)
    } else {
      const lm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok)
      if (lm) {
        const href = lm[2]
        out.push(
          href.startsWith('/') ? (
            <Link key={`${keyBase}-${i++}`} href={href} className="text-terracotta underline hover:text-charcoal">{lm[1]}</Link>
          ) : (
            <a key={`${keyBase}-${i++}`} href={href} className="text-terracotta underline hover:text-charcoal" rel="noopener" target="_blank">{lm[1]}</a>
          ),
        )
      }
    }
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function ArticleBody({ content, className = '' }: { content: string; className?: string }) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <section aria-label="Article" className={`space-y-5 ${className}`}>
      {blocks.map((block, bi) => {
        const k = `b${bi}`
        if (block.startsWith('### ')) {
          return <h3 key={k} className="font-display text-xl font-semibold text-charcoal pt-2">{inline(block.slice(4), k)}</h3>
        }
        if (block.startsWith('## ')) {
          return <h2 key={k} className="font-display text-2xl font-semibold text-charcoal pt-4">{inline(block.slice(3), k)}</h2>
        }
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
        if (lines.every((l) => /^[-•]\s+/.test(l))) {
          return (
            <ul key={k} className="list-disc ps-6 space-y-2 text-charcoal/85 leading-relaxed">
              {lines.map((l, li) => <li key={li}>{inline(l.replace(/^[-•]\s+/, ''), `${k}-${li}`)}</li>)}
            </ul>
          )
        }
        if (lines.every((l) => /^\d+[.)]\s+/.test(l))) {
          return (
            <ol key={k} className="list-decimal ps-6 space-y-2 text-charcoal/85 leading-relaxed">
              {lines.map((l, li) => <li key={li}>{inline(l.replace(/^\d+[.)]\s+/, ''), `${k}-${li}`)}</li>)}
            </ol>
          )
        }
        return <p key={k} className="text-charcoal/85 leading-relaxed text-base">{inline(block, k)}</p>
      })}
    </section>
  )
}
