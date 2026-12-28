interface BuddyNoteProps {
  label: string
  message: string
}

/**
 * Small, static Buddy mascot for hints, empty states, and completion.
 */
export function BuddyNote({ label, message }: BuddyNoteProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--surface-elevated)',
        border: '1px solid var(--border)',
      }}
      className="flex items-start gap-3 rounded-[10px] p-3"
    >
      <img
        src="/assets/buddy.png"
        alt="Buddy"
        className="w-8 h-8 rounded-[6px] object-contain shrink-0 mt-0.5"
      />
      <div className="min-w-0">
        <div style={{ color: 'var(--text)' }} className="text-xs font-semibold">
          {label}
        </div>
        <p style={{ color: 'var(--muted)' }} className="text-sm mt-0.5">
          {message}
        </p>
      </div>
    </div>
  )
}
