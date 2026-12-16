import { useState, useEffect } from 'react'
import Editor from '@monaco-editor/react'
import { Play, Terminal, Cpu, Sun, Moon } from 'lucide-react'
import { soundEngine } from '@/audio/soundEngine'
import { useGame } from '@/store/gameStore'

interface Esp32MonacoLabProps {
  starterCode: string
  expectedMode: 'blink' | 'sensor-threshold' | 'steady-on'
  hint: string
  onSolved: () => void
}

export function Esp32MonacoLab({
  starterCode,
  expectedMode,
  hint,
  onSolved,
}: Esp32MonacoLabProps) {
  const { incrementQuest } = useGame()
  const [code, setCode] = useState(starterCode)
  const [running, setRunning] = useState(false)
  const [ledOn, setLedOn] = useState(false)
  const [lightLevel, setLightLevel] = useState(400)
  const [logs, setLogs] = useState<string[]>(['[ESP32] Ready. Edit code and click Flash & Run.'])
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  useEffect(() => {
    if (!running || expectedMode !== 'blink') return
    const timer = setInterval(() => {
      setLedOn((prev) => !prev)
    }, 500)
    return () => clearInterval(timer)
  }, [running, expectedMode])

  useEffect(() => {
    if (!running || expectedMode !== 'sensor-threshold') return
    setLedOn(lightLevel < 1500)
  }, [running, expectedMode, lightLevel])

  const handleRun = () => {
    soundEngine.click()
    incrementQuest('dq-breadboard', 1)

    const normalized = code.replace(/\s+/g, ' ')

    if (expectedMode === 'blink') {
      const hasHigh = /digitalWrite\s*\([^,]+,\s*HIGH\s*\)/.test(normalized)
      const hasLow = /digitalWrite\s*\([^,]+,\s*LOW\s*\)/.test(normalized)
      const hasDelay = /delay\s*\(\s*\d+\s*\)/.test(normalized)

      if (hasHigh && hasLow && hasDelay) {
        soundEngine.correct()
        setRunning(true)
        setLogs([
          '[Compiler] Build succeeded (0 errors).',
          '[ESP32] Flashing firmware to GPIO 2...',
          '[Serial] GPIO 2 -> HIGH (3.3V) | delay(500) | LOW (0V)',
        ])
        setFeedback({ ok: true, msg: 'Firmware flashed! Look at GPIO 2 blinking like a firefly!' })
        onSolved()
      } else {
        soundEngine.wrong()
        setRunning(false)
        setLedOn(false)
        setLogs([
          '[Compiler] Firmware flashed, but LED is not blinking!',
          `[Hint] ${hint}`,
        ])
        setFeedback({ ok: false, msg: hint })
      }
      return
    }

    if (expectedMode === 'sensor-threshold') {
      const fixedCondition = /lightLevel\s*<\s*1500/.test(normalized)
      if (fixedCondition) {
        soundEngine.correct()
        setRunning(true)
        setLedOn(lightLevel < 1500)
        setLogs([
          '[Compiler] Build succeeded!',
          '[ESP32] Night-Lamp logic active: if (lightLevel < 1500) -> LAMP ON',
        ])
        setFeedback({
          ok: true,
          msg: 'Bug fixed! Try dragging the Light Sensor slider to test Dusk vs. Noon.',
        })
        onSolved()
      } else {
        soundEngine.wrong()
        setRunning(false)
        setLogs([
          '[ESP32] Warning: Lamp still turns ON in bright sunlight!',
          `[Hint] ${hint}`,
        ])
        setFeedback({ ok: false, msg: hint })
      }
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Monaco Editor */}
        <div className="lg:col-span-7 rounded-xl overflow-hidden border border-emerald-700/70 bg-[#1e1e1e]">
          <div className="flex items-center justify-between px-3 py-2 bg-[#0b261a] border-b border-emerald-800/80">
            <span className="font-mono text-xs font-semibold text-emerald-200 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-amber-300" />
              sketch_grove.ino
            </span>
            <button
              onClick={handleRun}
              className="game-btn inline-flex items-center gap-1.5 rounded-lg bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-3 py-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Flash & Run
            </button>
          </div>
          <Editor
            height="230px"
            defaultLanguage="cpp"
            theme="vs-dark"
            value={code}
            onChange={(val: string | undefined) => setCode(val ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 10 },
            }}
          />
        </div>

        {/* Live Virtual ESP32 + Serial Monitor */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="rounded-xl bg-[#04140d] border border-emerald-800/80 p-3 flex items-center justify-between">
            <div>
              <div className="font-mono text-xs font-bold text-amber-200">Virtual ESP32 DevKit</div>
              <div className="text-[11px] text-emerald-300/80 mt-0.5">
                GPIO 2 LED:{' '}
                <span className={ledOn ? 'text-amber-300 font-bold' : 'text-emerald-500'}>
                  {ledOn ? 'ON (3.3V)' : 'OFF (0V)'}
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-[#1e293b] border-2 border-slate-600">
              <span className="font-mono text-[9px] text-slate-300">ESP32</span>
              <span
                className={`absolute top-2 right-2 w-4 h-4 rounded-full transition-all ${
                  ledOn
                    ? 'bg-amber-300 shadow-[0_0_16px_#fbbf24]'
                    : 'bg-slate-700'
                }`}
              />
            </div>
          </div>

          {expectedMode === 'sensor-threshold' && (
            <div className="rounded-xl bg-[#04140d] border border-emerald-800/80 p-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-emerald-100 flex items-center gap-1">
                  {lightLevel < 1500 ? (
                    <Moon className="w-3.5 h-3.5 text-indigo-300" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  Light Sensor
                </span>
                <span className="font-mono text-amber-300 font-bold">{lightLevel}</span>
              </div>
              <input
                type="range"
                min={0}
                max={4095}
                step={50}
                value={lightLevel}
                onChange={(e) => setLightLevel(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          {/* Serial Monitor */}
          <div className="flex-1 rounded-xl bg-[#04140d] border border-emerald-800/80 p-3 font-mono text-[11px] text-emerald-200/90 space-y-1 min-h-[100px]">
            <div className="flex items-center gap-1.5 text-emerald-400/80 text-[10px] uppercase tracking-wider mb-1">
              <Terminal className="w-3 h-3" /> Serial Monitor
            </div>
            {logs.map((l, i) => (
              <div key={i} className="leading-snug">
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
            feedback.ok
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
              : 'bg-rose-500/15 border-rose-400/50 text-rose-100'
          }`}
        >
          {feedback.msg}
        </div>
      )}
    </div>
  )
}
