import React from 'react'

type BadgeTone = 'neutral' | 'accent' | 'warning' | 'danger'

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: React.ReactNode
  tone?: BadgeTone
  className?: string
}) {
  const styles: Record<BadgeTone, React.CSSProperties> = {
    neutral: {
      backgroundColor: 'var(--surface-elevated)',
      color: 'var(--muted)',
      border: '1px solid var(--border)',
    },
    accent: {
      backgroundColor: 'transparent',
      color: 'var(--accent)',
      border: '1px solid var(--accent)',
    },
    warning: {
      backgroundColor: 'transparent',
      color: 'var(--warning)',
      border: '1px solid var(--warning)',
    },
    danger: {
      backgroundColor: 'transparent',
      color: 'var(--danger)',
      border: '1px solid var(--danger)',
    },
  }

  return (
    <span
      style={styles[tone]}
      className={`inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  )
}
