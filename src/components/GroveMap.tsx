import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  BookOpen,
  Check,
  Cpu,
  Crown,
  FlaskConical,
  Lock,
  RotateCcw,
  ShieldCheck,
  Star,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { getLevelsByRegion, WORLD_REGIONS } from '@/data/allLevels'
import { useGame } from '@/store/gameStore'
import { BuddyCharacter } from './BuddyCharacter'
import { soundEngine } from '@/audio/soundEngine'
import type { GameLevel, LevelNodeType, RegionId } from '@/types/game'

interface GroveMapProps {
  regionId: RegionId
  onBackToTree: () => void
  onSelectLevel: (level: GameLevel) => void
}

function getNodeIcon(type: LevelNodeType) {
  switch (type) {
    case 'lesson':
      return BookOpen
    case 'experiment':
      return FlaskConical
    case 'checkpoint':
    case 'quiz':
      return ShieldCheck
    case 'project':
      return Cpu
    case 'boss':
      return Crown
  }
}

export function GroveMap({ regionId, onBackToTree, onSelectLevel }: GroveMapProps) {
  const { player, getLevelStatus, getNextAvailableLevelId } = useGame()
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [enteringLevelId, setEnteringLevelId] = useState<string | null>(null)
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 })

  const region = WORLD_REGIONS.find((r) => r.id === regionId) ?? WORLD_REGIONS[0]
  const levels = getLevelsByRegion(regionId)
  const completedInRegion = levels.filter((l) => player.completedLevels.includes(l.id)).length
  const nextGlobalId = getNextAvailableLevelId()
  const activeInRegion =
    levels.find((l) => l.id === nextGlobalId) ??
    levels.find((l) => !player.completedLevels.includes(l.id)) ??
    levels[levels.length - 1]

  const pathD = levels.reduce((acc, lvl, idx) => {
    if (idx === 0) return `M ${lvl.mapPos.x} ${lvl.mapPos.y}`
    const prev = levels[idx - 1].mapPos
    const midX = (prev.x + lvl.mapPos.x) / 2
    const midY = (prev.y + lvl.mapPos.y) / 2 - 14
    return `${acc} Q ${midX} ${midY} ${lvl.mapPos.x} ${lvl.mapPos.y}`
  }, '')

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    setDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setPan({
      x: Math.max(-240, Math.min(240, dragStart.current.panX + dx)),
      y: Math.max(-160, Math.min(160, dragStart.current.panY + dy)),
    })
  }

  const handlePointerUp = () => setDragging(false)

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.12 : -0.12
    setZoom((z) => Math.max(0.75, Math.min(1.65, Number((z + delta).toFixed(2)))))
  }

  const handleLevelClick = (lvl: GameLevel) => {
    const status = getLevelStatus(lvl.id)
    if (status === 'locked') {
      soundEngine.wrong()
      return
    }
    soundEngine.unlock()
    setEnteringLevelId(lvl.id)
    setTimeout(() => onSelectLevel(lvl), 300)
  }

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#061b12] select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: region.bgGradient }} />

      {/* Top Left Back & Region Badge */}
      <div className="absolute top-16 sm:top-20 left-4 sm:left-6 z-20 flex items-center gap-3 pointer-events-none">
        <button
          onClick={() => {
            soundEngine.click()
            onBackToTree()
          }}
          className="pointer-events-auto game-btn inline-flex items-center gap-2 rounded-2xl bg-[#0b271b]/95 border border-emerald-600/60 px-3.5 py-2 text-xs sm:text-sm font-bold text-amber-100 shadow-lg hover:border-amber-400/60 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-300" />
          Living Tree
        </button>

        <div className="hidden sm:block rounded-2xl bg-[#0b271b]/85 border border-emerald-700/50 px-4 py-2 backdrop-blur-sm">
          <div className="font-display font-bold text-sm text-amber-200">
            {region.title} <span className="text-xs font-normal text-emerald-300/80">({region.levelRange})</span>
          </div>
          <div className="text-[11px] text-emerald-300/80">
            {completedInRegion} / {levels.length} Levels Completed
          </div>
        </div>
      </div>

      {/* Camera Zoom Controls */}
      <div className="absolute bottom-20 sm:bottom-6 right-4 sm:right-6 z-20 flex flex-col gap-2">
        <button
          onClick={() => {
            soundEngine.click()
            setZoom((z) => Math.min(1.65, Number((z + 0.18).toFixed(2))))
          }}
          title="Zoom In"
          className="w-10 h-10 rounded-xl bg-[#0b271b]/95 border border-emerald-600/60 flex items-center justify-center text-emerald-100 hover:border-amber-400 cursor-pointer shadow-lg"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            soundEngine.click()
            setZoom((z) => Math.max(0.75, Number((z - 0.18).toFixed(2))))
          }}
          title="Zoom Out"
          className="w-10 h-10 rounded-xl bg-[#0b271b]/95 border border-emerald-600/60 flex items-center justify-center text-emerald-100 hover:border-amber-400 cursor-pointer shadow-lg"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            soundEngine.click()
            setZoom(1)
            setPan({ x: 0, y: 0 })
          }}
          title="Reset Camera"
          className="w-10 h-10 rounded-xl bg-[#0b271b]/95 border border-emerald-600/60 flex items-center justify-center text-emerald-100 hover:border-amber-400 cursor-pointer shadow-lg"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Pannable & Zoomable 20-Node Map Canvas */}
      <motion.div
        className="w-full h-full flex items-center justify-center px-6 py-16 sm:px-10 sm:py-16"
        animate={{
          scale: enteringLevelId ? 1.3 : zoom,
          x: pan.x,
          y: pan.y,
          opacity: enteringLevelId ? 0.35 : 1,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
      >
        <div className="relative w-full max-w-[1040px] aspect-[1000/620]">
          <svg viewBox="0 0 1000 620" className="w-full h-full drop-shadow-2xl">
            <rect
              x="24"
              y="24"
              width="952"
              height="572"
              rx="42"
              fill="#09291b"
              stroke="#1e5c3f"
              strokeWidth="4"
            />
            {/* Chapter Row Guides */}
            <text x="50" y="578" fill="#6ee7b7" fillOpacity="0.4" fontSize="12" fontWeight="700">
              {levels[0]?.chapterTitle}
            </text>
            <text x="50" y="428" fill="#6ee7b7" fillOpacity="0.4" fontSize="12" fontWeight="700">
              {levels[5]?.chapterTitle}
            </text>
            <text x="50" y="302" fill="#6ee7b7" fillOpacity="0.4" fontSize="12" fontWeight="700">
              {levels[10]?.chapterTitle}
            </text>
            <text x="50" y="168" fill="#6ee7b7" fillOpacity="0.4" fontSize="12" fontWeight="700">
              {levels[15]?.chapterTitle}
            </text>

            {/* Winding Adventure Trail */}
            <path
              d={pathD}
              fill="none"
              stroke="#3b2618"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={pathD}
              fill="none"
              stroke={region.accentColor}
              strokeOpacity="0.45"
              strokeWidth="3.5"
              strokeDasharray="9 11"
              strokeLinecap="round"
            />
          </svg>

          {levels.map((lvl) => {
            const status = getLevelStatus(lvl.id)
            const stars = player.levelStars[lvl.id] ?? 0
            const Icon = getNodeIcon(lvl.nodeType)
            const isCurrent = status === 'current'
            const isCompleted = status === 'completed'
            const isLocked = status === 'locked'
            const isBoss = lvl.nodeType === 'boss'

            return (
              <div
                key={lvl.id}
                style={{
                  left: `${(lvl.mapPos.x / 1000) * 100}%`,
                  top: `${(lvl.mapPos.y / 620) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              >
                {isCurrent && (
                  <div className="absolute -top-14 -left-10 pointer-events-none z-20">
                    <BuddyCharacter mood="happy" size="sm" />
                  </div>
                )}

                <motion.button
                  whileHover={!isLocked ? { scale: 1.12 } : undefined}
                  whileTap={!isLocked ? { scale: 0.94 } : undefined}
                  onClick={() => handleLevelClick(lvl)}
                  className={`relative flex items-center justify-center rounded-full border-3 transition-all cursor-pointer focus:outline-none ${
                    isBoss ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-10 h-10 sm:w-12 sm:h-12'
                  } ${
                    isCompleted
                      ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-amber-300 shadow-[0_0_16px_rgba(52,211,153,0.45)]'
                      : isCurrent
                        ? 'bg-gradient-to-b from-amber-400 to-amber-600 border-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.75)]'
                        : isLocked
                          ? 'bg-[#102b1e] border-emerald-900/80 text-emerald-600/70 cursor-not-allowed'
                          : 'bg-gradient-to-b from-emerald-600 to-emerald-800 border-emerald-300/70'
                  }`}
                >
                  {isLocked ? (
                    <Lock className="w-4 h-4" />
                  ) : isCompleted ? (
                    <Check className="w-5 h-5 text-white stroke-[3]" />
                  ) : (
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  )}

                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[#061810] border border-emerald-500/70 text-[10px] font-bold text-amber-200 flex items-center justify-center">
                    {lvl.number}
                  </span>

                  {isCurrent && (
                    <span className="absolute inset-0 rounded-full animate-ping bg-amber-400/35 pointer-events-none" />
                  )}
                </motion.button>

                {isCompleted && (
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-2.5 h-2.5 ${s <= stars ? 'text-amber-400 fill-amber-400' : 'text-emerald-800'}`}
                      />
                    ))}
                  </div>
                )}

                <div
                  className={`mt-0.5 px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-semibold whitespace-nowrap border ${
                    isCurrent
                      ? 'bg-amber-400 text-[#1b1404] border-amber-200 font-bold shadow'
                      : isLocked
                        ? 'bg-[#081d13]/85 text-emerald-500/70 border-emerald-900/60'
                        : 'bg-[#081d13]/90 text-emerald-100 border-emerald-700/60'
                  }`}
                >
                  {lvl.title}
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Bottom Next Mission Pill */}
      <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-3 rounded-2xl bg-[#0b271b]/95 border border-emerald-600/60 px-4 py-2.5 shadow-xl">
        <div className="text-xs">
          <span className="text-amber-300 font-bold uppercase tracking-wider">Next: </span>
          <span className="text-emerald-50 font-semibold">
            Lv.{activeInRegion.number} — {activeInRegion.title}
          </span>
        </div>
        <button
          onClick={() => handleLevelClick(activeInRegion)}
          className="game-btn rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-3 py-1.5 cursor-pointer"
        >
          Play
        </button>
      </div>
    </div>
  )
}
