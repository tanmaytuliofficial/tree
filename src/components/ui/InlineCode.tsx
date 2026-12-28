import React from 'react'

/**
 * Renders inline backticked segments (`code`) as styled <code> elements.
 * Raw backticks never appear on screen.
 */
export function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          const code = part.slice(1, -1)
          return (
            <code
              key={idx}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--accent)',
              }}
              className="rounded-[5px] px-1.5 py-0.5 font-mono text-[0.88em]"
            >
              {code}
            </code>
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </>
  )
}
