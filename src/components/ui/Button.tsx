import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const sizeClass = size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-sm'

  const variantStyle: React.CSSProperties =
    variant === 'primary'
      ? {
          backgroundColor: 'var(--accent)',
          color: 'var(--accent-fg)',
          border: '1px solid transparent',
        }
      : variant === 'secondary'
        ? {
            backgroundColor: 'var(--surface-elevated)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
          }
        : {
            backgroundColor: 'transparent',
            color: 'var(--muted)',
            border: '1px solid transparent',
          }

  return (
    <button
      style={variantStyle}
      className={`inline-flex items-center justify-center gap-2 rounded-[8px] font-medium transition-opacity duration-150 hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
