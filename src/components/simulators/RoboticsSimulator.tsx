import { useState } from 'react'
import { ArrowUp, RotateCcw, RotateCw, Play, Trash2 } from 'lucide-react'
import { soundEngine } from '@/audio/soundEngine'
import { useGame } from '@/store/gameStore'

interface RoboticsSimulatorProps {
  mode: 'move-goal' | 'obstacle-avoid' | 'smart-system'
  goalText: string
  onSolved: () => void
}

type Cmd = 'FWD' | 'LEFT' | 'RIGHT'

export function RoboticsSimulator({ mode, goalText, onSolved }: RoboticsSimulatorProps) {
  const { incrementQuest } = useGame()
  const hasObstacle = mode !== 'move-goal'

  const [queue, setQueue] = useState<Cmd[]>(
    hasObstacle ? ['FWD', 'RIGHT', 'FWD', 'FWD', 'LEFT', 'FWD', 'FWD'] : ['FWD', 'FWD', 'FWD']
  )
  const [robot, setRobot] = useState({ x: 0, y: 2, dir: 1 }) // dir: 0=N, 1=E, 2=S, 3=W
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null)
  const [running, setRunning] = useState(false)

  const goal = { x: 4, y: 2 }
  const obstacle = hasObstacle ? { x: 2, y: 2 } : null

  const runProgram = async () => {
    if (running) return
    soundEngine.click()
    incrementQuest('dq-breadboard', 1)
    setRunning(true)
    setStatus(null)

    let curr = { x: 0, y: 2, dir: 1 }
    setRobot(curr)

    for (const cmd of queue) {
      await new Promise((r) => setTimeout(r, 260))
      if (cmd === 'LEFT') {
        curr = { ...curr, dir: (curr.dir + 3) % 4 }
      } else if (cmd === 'RIGHT') {
        curr = { ...curr, dir: (curr.dir + 1) % 4 }
      } else {
        const dx = curr.dir === 1 ? 1 : curr.dir === 3 ? -1 : 0
        const dy = curr.dir === 2 ? 1 : curr.dir === 0 ? -1 : 0
        const nx = Math.max(0, Math.min(4, curr.x + dx))
        const ny = Math.max(0, Math.min(4, curr.y + dy))
        if (obstacle && nx === obstacle.x && ny === obstacle.y) {
          soundEngine.wrong()
          setRobot({ ...curr, x: nx, y: ny })
          setStatus({ ok: false, msg: 'BONK! The rover hit the Forest Boulder! Steer around (2,2).' })
          setRunning(false)
          return
        }
        curr = { ...curr, x: nx, y: ny }
      }
      setRobot(curr)
    }

    setRunning(false)
    if (curr.x === goal.x && curr.y === goal.y) {
      soundEngine.correct()
      setStatus({ ok: true, msg: 'Beacon reached! Autonomous navigation succeeded!' })
      onSolved()
    } else {
      soundEngine.wrong()
      setStatus({ ok: false, msg: `Stopped at (${curr.x}, ${curr.y})—goal is (${goal.x}, ${goal.y}). Adjust your commands!` })
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-bold text-amber-200 text-base">Robotics Arena Simulator</h4>
          <p className="text-xs text-emerald-200/80">{goalText}</p>
        </div>
        <button
          onClick={() => {
            soundEngine.click()
            setRobot({ x: 0, y: 2, dir: 1 })
            setStatus(null)
          }}
          className="rounded-xl bg-emerald-950 border border-emerald-700/60 px-3 py-1.5 text-xs text-emerald-200 cursor-pointer"
        >
          Reset Pos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* 5x5 Grid Arena */}
        <div className="md:col-span-6 rounded-xl bg-[#04140d] border border-emerald-800/80 p-3">
          <div className="grid grid-cols-5 gap-1.5 max-w-[260px] mx-auto">
            {Array.from({ length: 25 }).map((_, idx) => {
              const x = idx % 5
              const y = Math.floor(idx / 5)
              const isRobot = robot.x === x && robot.y === y
              const isGoal = goal.x === x && goal.y === y
              const isObs = obstacle && obstacle.x === x && obstacle.y === y
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-lg border flex items-center justify-center text-xs font-bold ${
                    isObs
                      ? 'bg-rose-950/80 border-rose-500/60 text-rose-300'
                      : isGoal
                        ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                        : 'bg-[#092418] border-emerald-800/70'
                  }`}
                >
                  {isRobot ? (
                    <span
                      className="w-6 h-6 rounded-md bg-sky-500 text-white flex items-center justify-center shadow"
                      style={{ transform: `rotate(${robot.dir * 90}deg)` }}
                    >
                      ▲
                    </span>
                  ) : isObs ? (
                    '🪨'
                  ) : isGoal ? (
                    '★'
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>

        {/* Command Queue Controls */}
        <div className="md:col-span-6 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                soundEngine.click()
                setQueue((q) => [...q, 'FWD'])
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0b291b] border border-emerald-600/60 px-3 py-2 text-xs font-bold text-emerald-100 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" /> + Forward
            </button>
            <button
              onClick={() => {
                soundEngine.click()
                setQueue((q) => [...q, 'LEFT'])
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0b291b] border border-emerald-600/60 px-3 py-2 text-xs font-bold text-emerald-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> + Left
            </button>
            <button
              onClick={() => {
                soundEngine.click()
                setQueue((q) => [...q, 'RIGHT'])
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0b291b] border border-emerald-600/60 px-3 py-2 text-xs font-bold text-emerald-100 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" /> + Right
            </button>
            <button
              onClick={() => {
                soundEngine.click()
                setQueue([])
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-rose-500/20 border border-rose-400/40 px-3 py-2 text-xs font-bold text-rose-200 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          </div>

          <div className="rounded-xl bg-[#04140d] border border-emerald-800/80 p-3 min-h-[68px] flex flex-wrap gap-1.5">
            {queue.length === 0 ? (
              <span className="text-xs text-emerald-500">Queue empty—add movement commands...</span>
            ) : (
              queue.map((cmd, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 rounded-md bg-emerald-900/70 border border-emerald-700/60 font-mono text-[11px] text-amber-200"
                >
                  {cmd}
                </span>
              ))
            )}
          </div>

          <button
            onClick={runProgram}
            disabled={running || queue.length === 0}
            className="game-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-5 py-2.5 cursor-pointer disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            {running ? 'Running...' : 'Run Robot'}
          </button>
        </div>
      </div>

      {status && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
            status.ok
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
              : 'bg-rose-500/15 border-rose-400/50 text-rose-100'
          }`}
        >
          {status.msg}
        </div>
      )}
    </div>
  )
}
