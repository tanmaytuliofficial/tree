import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Flame, Lightbulb, RotateCcw, Zap } from 'lucide-react'
import { soundEngine } from '@/audio/soundEngine'
import { useGame } from '@/store/gameStore'

interface VirtualBreadboardProps {
  requireEsp32?: boolean
  goalDescription: string
  onSolved?: () => void
  standalone?: boolean
}

export function VirtualBreadboard({
  requireEsp32 = false,
  goalDescription,
  onSolved,
  standalone = false,
}: VirtualBreadboardProps) {
  const { incrementQuest } = useGame()
  const [hasPowerWire, setHasPowerWire] = useState(false)
  const [hasResistor, setHasResistor] = useState(false)
  const [hasLed, setHasLed] = useState(false)
  const [hasGndWire, setHasGndWire] = useState(false)
  const [espGpioHigh, setEspGpioHigh] = useState(true)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const powerActive = requireEsp32 ? hasPowerWire && espGpioHigh : hasPowerWire
  const isShortOrOvercurrent = powerActive && hasLed && hasGndWire && !hasResistor
  const isCircuitComplete = powerActive && hasResistor && hasLed && hasGndWire

  const handleTest = () => {
    incrementQuest('dq-breadboard', 1)
    if (isShortOrOvercurrent) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage('Careful! Too much current is hitting the LED without a 220Ω Resistor!')
      return
    }
    if (!hasPowerWire) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage(
        requireEsp32
          ? 'Connect the GPIO 2 Jumper Wire to bring 3.3V power onto the breadboard!'
          : 'Connect the 3.3V Power Wire to start the current!'
      )
      return
    }
    if (!hasResistor) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage('Add the 220Ω Resistor to protect the LED from burning out!')
      return
    }
    if (!hasLed) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage('Place the Forest LED onto the breadboard!')
      return
    }
    if (!hasGndWire) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage('The circuit is still OPEN! Connect the GND Return Wire to complete the loop.')
      return
    }
    if (requireEsp32 && !espGpioHigh) {
      soundEngine.wrong()
      setIsSuccess(false)
      setStatusMessage('Your wiring is great, but ESP32 GPIO 2 is LOW (0V)! Toggle GPIO 2 to HIGH.')
      return
    }

    soundEngine.correct()
    setIsSuccess(true)
    setStatusMessage('Circuit complete! Current flows safely through the Resistor and lights the LED!')
    onSolved?.()
  }

  const resetBoard = () => {
    soundEngine.click()
    setHasPowerWire(false)
    setHasResistor(false)
    setHasLed(false)
    setHasGndWire(false)
    setStatusMessage(null)
    setIsSuccess(false)
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <h4 className="font-display font-bold text-amber-200 text-base">
            {standalone ? 'Circuit Grove Breadboard Workshop' : 'Virtual Breadboard Lab'}
          </h4>
          <p className="text-xs text-emerald-200/80">{goalDescription}</p>
        </div>
        <button
          onClick={resetBoard}
          className="inline-flex items-center gap-1 rounded-xl bg-emerald-950 border border-emerald-700/60 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:border-amber-400/60 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Component Tray */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <button
          onClick={() => {
            soundEngine.click()
            setHasPowerWire((v) => !v)
          }}
          className={`game-btn rounded-xl px-3 py-2 text-xs font-bold border text-left cursor-pointer ${
            hasPowerWire
              ? 'bg-rose-500/20 border-rose-400 text-rose-200'
              : 'bg-[#0b291b] border-emerald-700/60 text-emerald-100 hover:border-amber-400/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-75">1. Power</div>
          {requireEsp32 ? 'GPIO 2 Wire' : '3.3V Red Wire'}
        </button>

        <button
          onClick={() => {
            soundEngine.click()
            setHasResistor((v) => !v)
          }}
          className={`game-btn rounded-xl px-3 py-2 text-xs font-bold border text-left cursor-pointer ${
            hasResistor
              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
              : 'bg-[#0b291b] border-emerald-700/60 text-emerald-100 hover:border-amber-400/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-75">2. Protection</div>
          220Ω Resistor
        </button>

        <button
          onClick={() => {
            soundEngine.click()
            setHasLed((v) => !v)
          }}
          className={`game-btn rounded-xl px-3 py-2 text-xs font-bold border text-left cursor-pointer ${
            hasLed
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-[#0b291b] border-emerald-700/60 text-emerald-100 hover:border-amber-400/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-75">3. Output</div>
          Amber LED
        </button>

        <button
          onClick={() => {
            soundEngine.click()
            setHasGndWire((v) => !v)
          }}
          className={`game-btn rounded-xl px-3 py-2 text-xs font-bold border text-left cursor-pointer ${
            hasGndWire
              ? 'bg-sky-500/20 border-sky-400 text-sky-200'
              : 'bg-[#0b291b] border-emerald-700/60 text-emerald-100 hover:border-amber-400/50'
          }`}
        >
          <div className="text-[10px] uppercase opacity-75">4. Return</div>
          GND Black Wire
        </button>
      </div>

      {/* Interactive SVG Breadboard (+ Optional ESP32) */}
      <div className="rounded-xl bg-[#04140d] border border-emerald-800/80 p-3 overflow-x-auto">
        <svg viewBox="0 0 680 230" className="w-full min-w-[460px] h-auto">
          {/* Optional ESP32 Board */}
          {requireEsp32 && (
            <g transform="translate(12, 24)">
              <rect x="0" y="0" width="128" height="182" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <rect x="26" y="16" width="76" height="58" rx="4" fill="#94a3b8" />
              <text x="64" y="49" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                ESP32
              </text>
              <text x="16" y="108" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">
                GPIO 2
              </text>
              <circle
                cx="104"
                cy="104"
                r="7"
                fill={espGpioHigh ? '#fbbf24' : '#334155'}
                stroke="#f8fafc"
                strokeWidth="1.5"
              />
              <text x="16" y="146" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">
                GND
              </text>
              <circle cx="104" cy="142" r="7" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
            </g>
          )}

          {/* Solderless Breadboard Body */}
          <g transform={`translate(${requireEsp32 ? 165 : 55}, 24)`}>
            <rect x="0" y="0" width="490" height="182" rx="14" fill="#f5f0e1" stroke="#d6cdb4" strokeWidth="3" />
            {/* Power Rails */}
            <line x1="22" y1="22" x2="468" y2="22" stroke="#ef4444" strokeWidth="2.5" strokeOpacity="0.7" />
            <text x="10" y="26" fill="#dc2626" fontSize="12" fontWeight="700">+</text>
            <line x1="22" y1="160" x2="468" y2="160" stroke="#2563eb" strokeWidth="2.5" strokeOpacity="0.7" />
            <text x="10" y="164" fill="#2563eb" fontSize="12" fontWeight="700">-</text>

            {/* Center Channel */}
            <rect x="20" y="85" width="450" height="12" rx="3" fill="#dfd7c0" />

            {/* Breadboard Tie Holes */}
            {Array.from({ length: 15 }).map((_, col) => {
              const x = 38 + col * 30
              return (
                <g key={col}>
                  <circle cx={x} cy={22} r="3" fill="#475569" />
                  <circle cx={x} cy={52} r="3.5" fill="#334155" />
                  <circle cx={x} cy={70} r="3.5" fill="#334155" />
                  <circle cx={x} cy={112} r="3.5" fill="#334155" />
                  <circle cx={x} cy={130} r="3.5" fill="#334155" />
                  <circle cx={x} cy={160} r="3" fill="#475569" />
                </g>
              )
            })}

            {/* 1. Power Wire */}
            {hasPowerWire && (
              <path
                d={requireEsp32 ? 'M -49 104 C -15 104, 10 52, 68 52' : 'M 68 22 C 68 38, 68 42, 68 52'}
                fill="none"
                stroke="#ef4444"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}

            {/* 2. 220Ω Resistor bridging col 1 (x=68) to col 5 (x=188) */}
            {hasResistor && (
              <g>
                <line x1="68" y1="70" x2="188" y2="70" stroke="#94a3b8" strokeWidth="3.5" />
                <rect x="102" y="61" width="52" height="18" rx="6" fill="#e2b887" stroke="#92400e" strokeWidth="1.5" />
                <rect x="111" y="61" width="5" height="18" fill="#dc2626" />
                <rect x="122" y="61" width="5" height="18" fill="#dc2626" />
                <rect x="133" y="61" width="5" height="18" fill="#78350f" />
                <rect x="144" y="61" width="4" height="18" fill="#fbbf24" />
              </g>
            )}

            {/* 3. LED bridging col 5 (x=188) to col 9 (x=308) */}
            {hasLed && (
              <g>
                <line x1="188" y1="112" x2="230" y2="112" stroke="#94a3b8" strokeWidth="3.5" />
                <line x1="266" y1="112" x2="308" y2="112" stroke="#94a3b8" strokeWidth="3.5" />
                {/* Glow */}
                {isCircuitComplete && (
                  <motion.circle
                    cx="248"
                    cy="112"
                    r="28"
                    fill="#fbbf24"
                    opacity="0.45"
                    animate={{ scale: [0.95, 1.15, 0.95] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                {isShortOrOvercurrent && (
                  <circle cx="248" cy="112" r="24" fill="#ef4444" opacity="0.5" />
                )}
                <circle
                  cx="248"
                  cy="112"
                  r="16"
                  fill={isCircuitComplete ? '#fde047' : isShortOrOvercurrent ? '#f87171' : '#d97706'}
                  stroke="#78350f"
                  strokeWidth="2"
                />
                <text x="248" y="142" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
                  + LED -
                </text>
              </g>
            )}

            {/* 4. Ground Return Wire */}
            {hasGndWire && (
              <path
                d={requireEsp32 ? 'M 308 130 C 308 160, 120 160, -49 142' : 'M 308 130 C 308 148, 308 152, 308 160'}
                fill="none"
                stroke="#0f172a"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}
          </g>
        </svg>
      </div>

      {/* Controls & Verification */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {requireEsp32 && (
            <button
              onClick={() => {
                soundEngine.click()
                setEspGpioHigh((h) => !h)
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-mono font-bold cursor-pointer ${
                espGpioHigh ? 'bg-amber-400 text-[#1b1404]' : 'bg-emerald-900 text-emerald-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              GPIO 2: {espGpioHigh ? 'HIGH' : 'LOW'}
            </button>
          )}

          <div className="flex items-center gap-1.5 text-xs font-semibold">
            {isCircuitComplete ? (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Lightbulb className="w-4 h-4" /> LED Glowing!
              </span>
            ) : isShortOrOvercurrent ? (
              <span className="inline-flex items-center gap-1 text-rose-300">
                <Flame className="w-4 h-4" /> Overcurrent!
              </span>
            ) : (
              <span className="text-emerald-300/70">Circuit Open</span>
            )}
          </div>
        </div>

        {!standalone && (
          <button
            onClick={handleTest}
            className="game-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold text-xs sm:text-sm px-5 py-2.5 shadow-[0_4px_0_#b45309] cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            Test & Verify Circuit
          </button>
        )}
      </div>

      {statusMessage && (
        <div
          className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
            isSuccess
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
              : 'bg-rose-500/15 border-rose-400/50 text-rose-100'
          }`}
        >
          {statusMessage}
        </div>
      )}
    </div>
  )
}
