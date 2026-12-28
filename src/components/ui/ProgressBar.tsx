export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      style={{ backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border)' }}
      className="h-2 w-full rounded-[4px] overflow-hidden"
    >
      <div
        style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
        className="h-full transition-[width] duration-200"
      />
    </div>
  )
}
