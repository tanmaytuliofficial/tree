import { useState } from 'react'
import { CheckCircle2, Sparkles, Trash2 } from 'lucide-react'
import { soundEngine } from '@/audio/soundEngine'
import { useGame } from '@/store/gameStore'

interface AiLabSimulatorProps {
  mode: 'data-clean' | 'classifier' | 'prompt-craft'
  goalText: string
  onSolved: () => void
}

export function AiLabSimulator({ mode, goalText, onSolved }: AiLabSimulatorProps) {
  const { incrementQuest } = useGame()

  // Data Cleaning state
  const [rows, setRows] = useState([
    { id: 'r1', day: 'Mon', temp: '24°C', valid: true },
    { id: 'r2', day: 'Tue', temp: '-999°C', valid: false },
    { id: 'r3', day: 'Wed', temp: 'NULL', valid: false },
    { id: 'r4', day: 'Thu', temp: '25°C', valid: true },
  ])

  // Classifier threshold state
  const [threshold, setThreshold] = useState(2)

  // Prompt Craft state
  const [promptText, setPromptText] = useState(
    'Explain ESP32 safety to a beginner student in 3 short bullet points.'
  )

  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  const berries = [
    { name: 'Wild Berry A', sweet: 2, label: 'Sour' },
    { name: 'Wild Berry B', sweet: 3, label: 'Sour' },
    { name: 'Sun Berry C', sweet: 7, label: 'Sweet' },
    { name: 'Honey Berry D', sweet: 9, label: 'Sweet' },
  ]

  const verifyDataClean = () => {
    incrementQuest('dq-breadboard', 1)
    const hasBad = rows.some((r) => !r.valid)
    const hasGood = rows.filter((r) => r.valid).length === 2
    if (!hasBad && hasGood) {
      soundEngine.correct()
      setMsg({ ok: true, text: 'Dataset 100% clean! No outliers or missing cells remain.' })
      onSolved()
    } else {
      soundEngine.wrong()
      setMsg({ ok: false, text: 'Remove the -999°C outlier and NULL row (keep the valid rows!).' })
    }
  }

  const verifyClassifier = () => {
    incrementQuest('dq-breadboard', 1)
    const correct = berries.filter((b) => (b.sweet >= threshold ? 'Sweet' : 'Sour') === b.label).length
    if (correct === berries.length) {
      soundEngine.correct()
      setMsg({ ok: true, text: `100% Accuracy (${correct}/${berries.length})! Sweet & Sour berries cleanly separated.` })
      onSolved()
    } else {
      soundEngine.wrong()
      setMsg({ ok: false, text: `Accuracy is ${correct}/${berries.length}. Slide the Sweetness threshold between 4 and 7!` })
    }
  }

  const verifyPrompt = () => {
    incrementQuest('dq-breadboard', 1)
    const words = promptText.trim().split(/\s+/).length
    if (words >= 8) {
      soundEngine.correct()
      setMsg({
        ok: true,
        text: 'Strong, specific prompt! Clear audience, topic, and output format.',
      })
      onSolved()
    } else {
      soundEngine.wrong()
      setMsg({
        ok: false,
        text: 'Make your prompt more specific (at least 8 words with audience + format)!',
      })
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5 space-y-4">
      <div>
        <h4 className="font-display font-bold text-amber-200 text-base flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-violet-300" /> AI Canopy Lab
        </h4>
        <p className="text-xs text-emerald-200/80">{goalText}</p>
      </div>

      {mode === 'data-clean' && (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#04140d] border border-emerald-800/80 divide-y divide-emerald-900/70">
            {rows.map((r) => (
              <div key={r.id} className="flex items-center justify-between px-4 py-2.5 text-xs">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-emerald-300">{r.day}</span>
                  <span className={`font-mono font-bold ${r.valid ? 'text-emerald-100' : 'text-rose-300'}`}>
                    {r.temp}
                  </span>
                </div>
                <button
                  onClick={() => {
                    soundEngine.click()
                    setRows((prev) => prev.filter((item) => item.id !== r.id))
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-500/20 border border-rose-400/40 px-2.5 py-1 text-rose-200 hover:bg-rose-500/30 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Drop Row
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={verifyDataClean}
            className="game-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-5 py-2.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" /> Verify Clean Dataset
          </button>
        </div>
      )}

      {mode === 'classifier' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-100 font-semibold">Sweetness Threshold (Sweet if ≥ {threshold})</span>
            <span className="font-mono text-amber-300 font-bold">{threshold} / 10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="grid grid-cols-2 gap-2">
            {berries.map((b) => {
              const pred = b.sweet >= threshold ? 'Sweet' : 'Sour'
              const ok = pred === b.label
              return (
                <div
                  key={b.name}
                  className={`rounded-xl border px-3 py-2 text-xs ${
                    ok ? 'bg-emerald-500/15 border-emerald-400/50' : 'bg-rose-500/15 border-rose-400/50'
                  }`}
                >
                  <div className="font-bold text-emerald-50">{b.name} (Sweetness: {b.sweet})</div>
                  <div className="text-[11px] text-emerald-200/80">
                    True: {b.label} | Model: <strong>{pred}</strong>
                  </div>
                </div>
              )
            })}
          </div>
          <button
            onClick={verifyClassifier}
            className="game-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-5 py-2.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" /> Evaluate Model
          </button>
        </div>
      )}

      {mode === 'prompt-craft' && (
        <div className="space-y-3">
          <textarea
            rows={3}
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="w-full rounded-xl bg-[#04140d] border border-emerald-700/70 p-3 text-xs sm:text-sm text-emerald-50 focus:outline-none focus:border-amber-400"
          />
          <button
            onClick={verifyPrompt}
            className="game-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-5 py-2.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Test Prompt
          </button>
        </div>
      )}

      {msg && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
            msg.ok
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
              : 'bg-rose-500/15 border-rose-400/50 text-rose-100'
          }`}
        >
          {msg.text}
        </div>
      )}
    </div>
  )
}
