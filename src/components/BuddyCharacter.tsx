import { motion } from 'framer-motion'

export type BuddyMood =
  | 'idle'
  | 'happy'
  | 'thinking'
  | 'confused'
  | 'celebrating'
  | 'teaching'
  | 'walking'

interface BuddyCharacterProps {
  mood?: BuddyMood
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_MAP = {
  sm: 64,
  md: 96,
  lg: 132,
  xl: 184,
}

export function BuddyCharacter({ mood = 'idle', size = 'md', className = '' }: BuddyCharacterProps) {
  const px = SIZE_MAP[size]

  const bodyAnimation =
    mood === 'celebrating'
      ? { y: [0, -14, 0, -10, 0], rotate: [0, -5, 5, -3, 0] }
      : mood === 'walking'
        ? { y: [0, -5, 0, -5, 0], rotate: [-3, 3, -3] }
        : mood === 'happy'
          ? { y: [0, -7, 0], scale: [1, 1.03, 1] }
          : mood === 'confused'
            ? { rotate: [0, -6, 4, -4, 0] }
            : mood === 'thinking'
              ? { y: [0, -3, 0], rotate: [0, 3, 0] }
              : { y: [0, -4, 0] }

  const transition =
    mood === 'celebrating'
      ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'walking'
        ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' as const }
        : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const }

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: px, height: px }}
      animate={bodyAnimation}
      transition={transition}
      aria-label={`Buddy is ${mood}`}
    >
      {/* Soft magical blue-cyan aura matching mascot */}
      <div
        className="absolute inset-2 rounded-full blur-xl opacity-45 pointer-events-none"
        style={{
          background:
            mood === 'celebrating'
              ? 'radial-gradient(circle, rgba(251,191,36,0.55) 0%, rgba(59,130,246,0.35) 60%, transparent 100%)'
              : 'radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(37,99,235,0.25) 65%, transparent 100%)',
        }}
      />

      <svg viewBox="0 0 200 210" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
        <defs>
          <linearGradient id="buddyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="buddyShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="visorBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#111b33" />
            <stop offset="100%" stopColor="#070c18" />
          </linearGradient>
          <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="100" cy="196" rx="44" ry="8" fill="rgba(0,0,0,0.35)" />

        {/* Fluffy cloud / tree-canopy hair (signature Buddy silhouette) */}
        <circle cx="58" cy="64" r="24" fill="url(#buddyBlue)" />
        <circle cx="80" cy="40" r="26" fill="url(#buddyBlue)" />
        <circle cx="112" cy="34" r="28" fill="url(#buddyBlue)" />
        <circle cx="142" cy="54" r="23" fill="url(#buddyBlue)" />
        <circle cx="148" cy="76" r="17" fill="url(#buddyShadow)" />

        {/* Left & Right Legs */}
        <motion.rect
          x="74"
          y="162"
          width="19"
          height="26"
          rx="9.5"
          fill="url(#buddyShadow)"
          animate={mood === 'walking' ? { y: [162, 156, 162] } : undefined}
          transition={{ duration: 0.45, repeat: Infinity }}
        />
        <motion.rect
          x="107"
          y="162"
          width="19"
          height="26"
          rx="9.5"
          fill="url(#buddyShadow)"
          animate={mood === 'walking' ? { y: [156, 162, 156] } : undefined}
          transition={{ duration: 0.45, repeat: Infinity }}
        />

        {/* Left Arm */}
        <motion.rect
          x="29"
          y="116"
          width="34"
          height="18"
          rx="9"
          fill="url(#buddyBlue)"
          style={{ transformOrigin: '60px 125px' }}
          animate={
            mood === 'celebrating'
              ? { rotate: [25, 55, 25] }
              : mood === 'teaching'
                ? { rotate: [10, 28, 10] }
                : { rotate: [-14, -8, -14] }
          }
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Right Arm */}
        <motion.rect
          x="137"
          y="116"
          width="34"
          height="18"
          rx="9"
          fill="url(#buddyBlue)"
          style={{ transformOrigin: '140px 125px' }}
          animate={
            mood === 'celebrating'
              ? { rotate: [-25, -55, -25] }
              : mood === 'teaching'
                ? { rotate: [-35, -50, -35] }
                : mood === 'thinking'
                  ? { rotate: [-40, -45, -40] }
                  : { rotate: [14, 8, 14] }
          }
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Body */}
        <ellipse cx="100" cy="144" rx="41" ry="32" fill="url(#buddyBlue)" />

        {/* HackLab 'H' chest emblem */}
        <g transform="translate(86, 129)">
          <rect x="0" y="0" width="6.5" height="27" rx="2" fill="#ffffff" />
          <rect x="21" y="0" width="6.5" height="27" rx="2" fill="#ffffff" />
          <path
            d="M3.5 2 Q3.5 14 14 14 L25 14"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>

        {/* Head */}
        <rect x="44" y="48" width="112" height="78" rx="34" fill="url(#buddyBlue)" />

        {/* Dark Terminal Visor */}
        <rect
          x="56"
          y="60"
          width="88"
          height="54"
          rx="18"
          fill="url(#visorBg)"
          stroke="#1e3a8a"
          strokeWidth="2"
        />

        {/* Expressive Cyan Terminal Face */}
        <g filter="url(#cyanGlow)">
          {mood === 'happy' || mood === 'celebrating' ? (
            <>
              {/* ^ _ ^ happy terminal eyes */}
              <path
                d="M72 88 L82 77 L92 88"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M108 88 L118 77 L128 88"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M92 98 Q100 105 108 98"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'confused' ? (
            <>
              <text
                x="72"
                y="95"
                fill="#67e8f9"
                fontSize="26"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                ?
              </text>
              <line x1="103" y1="98" x2="124" y2="98" stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <path
                d="M72 78 L86 87 L72 96"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="114" cy="84" r="3.5" fill="#67e8f9" />
              <circle cx="126" cy="84" r="3.5" fill="#67e8f9" />
            </>
          ) : (
            <>
              {/* Signature >_ face */}
              <path
                d="M72 76 L89 87 L72 98"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.line
                x1="103"
                y1="98"
                x2="125"
                y2="98"
                stroke="#67e8f9"
                strokeWidth="6"
                strokeLinecap="round"
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </>
          )}
        </g>

        {/* Celebration Sparkles */}
        {mood === 'celebrating' && (
          <g>
            <motion.path
              d="M28 40 L31 48 L39 51 L31 54 L28 62 L25 54 L17 51 L25 48 Z"
              fill="#fbbf24"
              animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.path
              d="M172 34 L175 42 L183 45 L175 48 L172 56 L169 48 L161 45 L169 42 Z"
              fill="#34d399"
              animate={{ scale: [1.1, 0.7, 1.1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.1, repeat: Infinity }}
            />
          </g>
        )}
      </svg>
    </motion.div>
  )
}
