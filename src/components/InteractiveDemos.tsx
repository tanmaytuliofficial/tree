import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, Flame, Sun, Moon, Zap, ToggleLeft, ToggleRight } from 'lucide-react'
import type { DemoConfig } from '@/types/game'
import { soundEngine } from '@/audio/soundEngine'

export function InteractiveDemos({ demo }: { demo: DemoConfig }) {
  if (demo.kind === 'electron-flow') return <ElectronFlowDemo demo={demo} />
  if (demo.kind === 'circuit-switch') return <CircuitSwitchDemo demo={demo} />
  if (demo.kind === 'resistor-safety') return <ResistorSafetyDemo demo={demo} />
  if (demo.kind === 'series-parallel') return <SeriesParallelDemo demo={demo} />
  if (demo.kind === 'gpio-signal') return <GpioSignalDemo demo={demo} />
  if (demo.kind === 'sensor-threshold') return <SensorThresholdDemo demo={demo} />
  if (demo.kind === 'binary-bits') return <BinaryBitsDemo demo={demo} />
  if (demo.kind === 'logic-gate') return <LogicGateDemo demo={demo} />
  if (demo.kind === 'neural-weights') return <NeuralWeightsDemo demo={demo} />
  if (demo.kind === 'robot-motors') return <RobotMotorsDemo demo={demo} />
  return null
}

function ElectronFlowDemo({ demo }: { demo: DemoConfig }) {
  const [voltage, setVoltage] = useState(5)
  const duration = Math.max(0.45, 2.8 - voltage * 0.22)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300">
          {voltage}V Push
        </span>
      </div>
      <p className="text-xs text-emerald-200/80 mb-4">{demo.caption}</p>

      {/* Wire Animation */}
      <div className="relative h-20 rounded-xl bg-[#04140d] border border-emerald-800/80 flex items-center justify-between px-4 overflow-hidden mb-4">
        <div className="z-10 px-2.5 py-1.5 rounded-lg bg-amber-500 text-[#1b1404] font-bold text-xs shadow">
          Battery ({voltage}V)
        </div>
        <div className="flex-1 mx-3 h-2.5 rounded-full bg-emerald-950 relative overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={`${voltage}-${i}`}
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-300 shadow-[0_0_8px_#fbbf24]"
              animate={{ left: ['-8%', '108%'] }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'linear',
                delay: (duration / 5) * i,
              }}
            />
          ))}
        </div>
        <div
          className="z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all"
          style={{
            backgroundColor: `rgba(251, 191, 36, ${0.12 + voltage * 0.05})`,
            borderColor: 'rgba(251, 191, 36, 0.5)',
            color: '#fef3c7',
          }}
        >
          <Lightbulb className="w-4 h-4 text-amber-300" />
          Lamp
        </div>
      </div>

      <input
        type="range"
        min={1}
        max={9}
        value={voltage}
        onChange={(e) => setVoltage(Number(e.target.value))}
        className="w-full accent-amber-400 cursor-pointer"
      />
      <div className="flex justify-between text-[11px] text-emerald-300/70 mt-1">
        <span>1V (Gentle trickle)</span>
        <span>9V (Fast current!)</span>
      </div>
    </div>
  )
}

function CircuitSwitchDemo({ demo }: { demo: DemoConfig }) {
  const [closed, setClosed] = useState(false)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <h4 className="font-display font-bold text-amber-200 text-base mb-1">{demo.title}</h4>
      <p className="text-xs text-emerald-200/80 mb-4">{demo.caption}</p>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl bg-[#04140d] border border-emerald-800/80 p-4">
        <button
          onClick={() => {
            soundEngine.click()
            setClosed((c) => !c)
          }}
          className={`game-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer ${
            closed
              ? 'bg-emerald-500 text-[#04140d] shadow-[0_3px_0_#047857]'
              : 'bg-emerald-900/80 text-emerald-100 border border-emerald-600/60'
          }`}
        >
          {closed ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
          Switch: {closed ? 'CLOSED (Loop Complete)' : 'OPEN (Broken Path)'}
        </button>

        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              closed
                ? 'bg-amber-400 text-[#1b1404] shadow-[0_0_25px_rgba(251,191,36,0.85)]'
                : 'bg-emerald-950 text-emerald-600 border border-emerald-800'
            }`}
          >
            <Lightbulb className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-emerald-100">
            {closed ? 'Current flowing! Lamp ON' : 'No path back. Lamp OFF'}
          </span>
        </div>
      </div>
    </div>
  )
}

function ResistorSafetyDemo({ demo }: { demo: DemoConfig }) {
  const [ohms, setOhms] = useState(220)
  const isDanger = ohms < 100
  const isDim = ohms > 1000

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-900 text-emerald-200">
          {ohms} Ω
        </span>
      </div>
      <p className="text-xs text-emerald-200/80 mb-4">{demo.caption}</p>

      <div className="flex items-center justify-between gap-4 rounded-xl bg-[#04140d] border border-emerald-800/80 p-4 mb-4">
        <div className="text-xs text-emerald-100">
          <div className="font-bold text-amber-300">9V Battery → {ohms}Ω Resistor → LED</div>
          <div className="mt-1 text-emerald-200/80">
            {isDanger
              ? 'DANGER! Too much current — LED overheats and pops!'
              : isDim
                ? 'Very high resistance — LED is super safe, but very dim.'
                : 'Sweet spot! Resistor limits current so the LED shines brightly and safely.'}
          </div>
        </div>
        <div
          className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center transition-all ${
            isDanger
              ? 'bg-rose-500/30 border-2 border-rose-400 text-rose-300 animate-pulse'
              : isDim
                ? 'bg-amber-400/20 text-amber-200/50'
                : 'bg-amber-400 text-[#1b1404] shadow-[0_0_24px_rgba(251,191,36,0.8)]'
          }`}
        >
          {isDanger ? <Flame className="w-6 h-6" /> : <Lightbulb className="w-6 h-6" />}
        </div>
      </div>

      <input
        type="range"
        min={20}
        max={2200}
        step={20}
        value={ohms}
        onChange={(e) => setOhms(Number(e.target.value))}
        className="w-full accent-amber-400 cursor-pointer"
      />
    </div>
  )
}

function SeriesParallelDemo({ demo }: { demo: DemoConfig }) {
  const [mode, setMode] = useState<'series' | 'parallel'>('series')
  const [bulbABroken, setBulbABroken] = useState(false)

  const bulbBLit = mode === 'parallel' ? true : !bulbABroken

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <h4 className="font-display font-bold text-amber-200 text-base mb-1">{demo.title}</h4>
      <p className="text-xs text-emerald-200/80 mb-3">{demo.caption}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => {
            soundEngine.click()
            setMode('series')
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
            mode === 'series'
              ? 'bg-amber-400 text-[#1b1404]'
              : 'bg-emerald-900/70 text-emerald-200'
          }`}
        >
          Series (1 Path)
        </button>
        <button
          onClick={() => {
            soundEngine.click()
            setMode('parallel')
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
            mode === 'parallel'
              ? 'bg-amber-400 text-[#1b1404]'
              : 'bg-emerald-900/70 text-emerald-200'
          }`}
        >
          Parallel (2 Branches)
        </button>
        <button
          onClick={() => {
            soundEngine.click()
            setBulbABroken((b) => !b)
          }}
          className="ml-auto px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/20 border border-rose-400/50 text-rose-200 cursor-pointer"
        >
          {bulbABroken ? 'Repair Lantern A' : 'Break Lantern A'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#04140d] border border-emerald-800/80 p-4">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              bulbABroken
                ? 'bg-rose-950 text-rose-400 border border-rose-500/50'
                : 'bg-amber-400 text-[#1b1404] shadow-[0_0_18px_rgba(251,191,36,0.7)]'
            }`}
          >
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <div className="font-bold text-emerald-100">Lantern A</div>
            <div className="text-emerald-300/75">{bulbABroken ? 'Broken!' : 'Glowing'}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              bulbBLit
                ? 'bg-amber-400 text-[#1b1404] shadow-[0_0_18px_rgba(251,191,36,0.7)]'
                : 'bg-emerald-950 text-emerald-600 border border-emerald-800'
            }`}
          >
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="text-xs">
            <div className="font-bold text-emerald-100">Lantern B</div>
            <div className="text-emerald-300/75">
              {bulbBLit ? 'Still Glowing!' : 'Dark (Chain broken!)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function GpioSignalDemo({ demo }: { demo: DemoConfig }) {
  const [high, setHigh] = useState(true)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <h4 className="font-display font-bold text-amber-200 text-base mb-1">{demo.title}</h4>
      <p className="text-xs text-emerald-200/80 mb-4">{demo.caption}</p>

      <div className="flex items-center justify-between gap-4 rounded-xl bg-[#04140d] border border-emerald-800/80 p-4">
        <button
          onClick={() => {
            soundEngine.click()
            setHigh((h) => !h)
          }}
          className={`game-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold cursor-pointer ${
            high ? 'bg-amber-400 text-[#1b1404]' : 'bg-emerald-900 text-emerald-200'
          }`}
        >
          <Zap className="w-4 h-4" />
          GPIO 2: {high ? 'HIGH (3.3V)' : 'LOW (0V)'}
        </button>

        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
            high
              ? 'bg-cyan-400 text-[#04140d] shadow-[0_0_22px_rgba(34,211,238,0.85)]'
              : 'bg-emerald-950 text-emerald-700 border border-emerald-800'
          }`}
        >
          <Lightbulb className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}

function SensorThresholdDemo({ demo }: { demo: DemoConfig }) {
  const [light, setLight] = useState(600)
  const isDark = light < 1500

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-900 text-amber-300">
          lightLevel = {light}
        </span>
      </div>
      <p className="text-xs text-emerald-200/80 mb-3">{demo.caption}</p>

      <div className="flex items-center justify-between rounded-xl bg-[#04140d] border border-emerald-800/80 p-4 mb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-100">
          {isDark ? <Moon className="w-5 h-5 text-indigo-300" /> : <Sun className="w-5 h-5 text-amber-300" />}
          {isDark ? 'Nighttime (< 1500) → Lamp should turn ON' : 'Daylight (≥ 1500) → Lamp should rest OFF'}
        </div>
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center ${
            isDark ? 'bg-amber-400 text-[#1b1404] shadow-[0_0_16px_#fbbf24]' : 'bg-emerald-950 text-emerald-700'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={4095}
        step={50}
        value={light}
        onChange={(e) => setLight(Number(e.target.value))}
        className="w-full accent-amber-400 cursor-pointer"
      />
    </div>
  )
}

function BinaryBitsDemo({ demo }: { demo: DemoConfig }) {
  const [bits, setBits] = useState([0, 1, 0, 1])
  const weights = [8, 4, 2, 1]
  const decimal = bits.reduce((acc, b, i) => acc + b * weights[i], 0)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
        <span className="font-mono text-sm font-bold px-3 py-1 rounded-lg bg-amber-400 text-[#1b1404]">
          Decimal = {decimal}
        </span>
      </div>
      <p className="text-xs text-emerald-200/80 mb-4">{demo.caption}</p>
      <div className="grid grid-cols-4 gap-2.5">
        {bits.map((b, i) => (
          <button
            key={i}
            onClick={() => {
              soundEngine.click()
              setBits((prev) => prev.map((v, idx) => (idx === i ? (v ? 0 : 1) : v)))
            }}
            className={`game-btn rounded-xl p-3 border-2 text-center cursor-pointer ${
              b
                ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                : 'bg-[#04140d] border-emerald-800 text-emerald-400'
            }`}
          >
            <div className="text-[10px] font-semibold opacity-75">Value {weights[i]}</div>
            <div className="font-mono text-2xl font-bold">{b}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function LogicGateDemo({ demo }: { demo: DemoConfig }) {
  const [a, setA] = useState(true)
  const [b, setB] = useState(false)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5">
      <h4 className="font-display font-bold text-amber-200 text-base mb-1">{demo.title}</h4>
      <p className="text-xs text-emerald-200/80 mb-3">{demo.caption}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={() => {
            soundEngine.click()
            setA((v) => !v)
          }}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer ${
            a ? 'bg-emerald-500 text-[#04140d]' : 'bg-emerald-950 text-emerald-300 border border-emerald-700'
          }`}
        >
          Lantern Badge (A): {a ? 'TRUE' : 'FALSE'}
        </button>
        <button
          onClick={() => {
            soundEngine.click()
            setB((v) => !v)
          }}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer ${
            b ? 'bg-emerald-500 text-[#04140d]' : 'bg-emerald-950 text-emerald-300 border border-emerald-700'
          }`}
        >
          Leaf Key (B): {b ? 'TRUE' : 'FALSE'}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-[#04140d] border border-emerald-800 p-3">
          <div className="text-emerald-300/75">A AND B</div>
          <div className={`font-mono font-bold text-sm ${a && b ? 'text-amber-300' : 'text-rose-300'}`}>
            {a && b ? 'BRIDGE OPENS' : 'LOCKED'}
          </div>
        </div>
        <div className="rounded-xl bg-[#04140d] border border-emerald-800 p-3">
          <div className="text-emerald-300/75">A OR B</div>
          <div className={`font-mono font-bold text-sm ${a || b ? 'text-amber-300' : 'text-rose-300'}`}>
            {a || b ? 'BRIDGE OPENS' : 'LOCKED'}
          </div>
        </div>
      </div>
    </div>
  )
}

function NeuralWeightsDemo({ demo }: { demo: DemoConfig }) {
  const [w1, setW1] = useState(2)
  const [w2, setW2] = useState(1)
  const score = 1 * w1 + 1 * w2
  const fires = score >= 4

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
        <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${fires ? 'bg-amber-400 text-[#1b1404]' : 'bg-emerald-950 text-emerald-300'}`}>
          Sum: {score} → {fires ? 'FIRES!' : 'Quiet (< 4)'}
        </span>
      </div>
      <p className="text-xs text-emerald-200/80">{demo.caption}</p>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="mb-1 text-emerald-200">Weight 1: {w1}</div>
          <input type="range" min={0} max={5} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="mb-1 text-emerald-200">Weight 2: {w2}</div>
          <input type="range" min={0} max={5} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
      </div>
    </div>
  )
}

function RobotMotorsDemo({ demo }: { demo: DemoConfig }) {
  const [angle, setAngle] = useState(90)
  const [rpm, setRpm] = useState(120)

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5 space-y-3">
      <h4 className="font-display font-bold text-amber-200 text-base">{demo.title}</h4>
      <p className="text-xs text-emerald-200/80">{demo.caption}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-[#04140d] border border-emerald-800 p-3">
          <div className="flex justify-between mb-1">
            <span className="font-bold text-emerald-100">DC Wheel Speed</span>
            <span className="font-mono text-amber-300">{rpm} RPM</span>
          </div>
          <input type="range" min={0} max={250} value={rpm} onChange={(e) => setRpm(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div className="rounded-xl bg-[#04140d] border border-emerald-800 p-3">
          <div className="flex justify-between mb-1">
            <span className="font-bold text-emerald-100">Servo Arm Angle</span>
            <span className="font-mono text-amber-300">{angle}°</span>
          </div>
          <input type="range" min={0} max={180} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
      </div>
    </div>
  )
}
