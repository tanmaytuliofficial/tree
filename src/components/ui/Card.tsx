import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  elevated?: boolean
}

export function Card({ children, className = '', elevated = false }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: elevated ? 'var(--surface-elevated)' : 'var(--surface)',
        border: '1px solid var(--border)',
      }}
      className={`rounded-[10px] p-4 sm:p-6 ${className}`}
    >
      {children}
    </div>
  )
}
