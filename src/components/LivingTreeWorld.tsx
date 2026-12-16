import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Compass, Crown, Lock, Play, ZoomIn, ZoomOut } from 'lucide-react'
import { ALL_LEVELS, WORLD_REGIONS } from '@/data/allLevels'
import { GROVE_CAMERA_TARGETS, WORLD_LEVEL_COORDS } from '@/data/treeWorldLayout'
import { useGame } from '@/store/gameStore'
import { BuddyCharacter } from './BuddyCharacter'
import { LivingTreeArtwork } from './LivingTreeArtwork'
import { soundEngine } from '@/audio/soundEngine'
import type { GameLevel, RegionId } from '@/types/game'

interface LivingTreeWorldProps {
  onSelectLevel: (level: GameLevel) => void
}

export function LivingTreeWorld({ onSelectLevel }: LivingTreeWorldProps) {
  const { player, treeGrowthStage, getLevelStatus, getNextAvailableLevelId } = useGame()
  const containerRef = useRef<HTMLDivElement>(null)

  const nextLevelId = getNextAvailableLevelId()
  const nextLevel = ALL_LEVELS.find((l) => l.id === nextLevelId) ?? ALL_LEVELS[0]
  const nextCoord = WORLD_LEVEL_COORDS[nextLevel.number] ?? { x: 1200, y: 1500 }

  // Camera state: world center (wx, wy) and zoom
  const [camera, setCamera] = useState({ wx: nextCoord.x, wy: nextCoord.y, zoom: 0.85 })
  const [dragging, setDragging] = useState(false)
  const [hoveredLevel, setHoveredLevel] = useState<GameLevel | null>(null)
  const [enteringId, setEnteringId] = useState<string | null>(null)
  const dragRef = useRef({ x: 0, y: 0, wx: 0, wy: 0, moved: false })

  // Smoothly focus on active level on initial mount
  useEffect(() => {
    setCamera({ wx: nextCoord.x, wy: nextCoord.y, zoom: 0.85 })
  }, [nextCoord.x, nextCoord.y])

  const glideTo = useCallback((wx: number, wy: number, zoom = 0.85) => {
    setCamera({
      wx: Math.max(200, Math.min(2200, wx)),
      wy: Math.max(150, Math.min(1650, wy)),
      zoom: Math.max(0.42, Math.min(1.45, zoom)),
    })
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    setDragging(true)
    dragRef.current = { x: e.clientX, y: e.clientY, wx: camera.wx, wy: camera.wy, moved: false }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const dx = e.clientX - dragRef.current.x
    const dy = e.clientY - dragRef.current.y
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true
    setCamera((c) => ({
      ...c,
      wx: Math.max(200, Math.min(2200, dragRef.current.wx - dx / c.zoom)),
      wy: Math.max(150, Math.min(1650, dragRef.current.wy - dy / c.zoom)),
    }))
  }

  const handlePointerUp = () => setDragging(false)

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.1 : -0.1
    setCamera((c) => ({
      ...c,
      zoom: Math.max(0.42, Math.min(1.45, Number((c.zoom + delta).toFixed(2)))),
    }))
  }

  const handleLevelClick = (lvl: GameLevel) => {
    const status = getLevelStatus(lvl.id)
    if (status === 'locked') {
      soundEngine.wrong()
      return
    }
    soundEngine.unlock()
    const coord = WORLD_LEVEL_COORDS[lvl.number]
    if (coord) {
      glideTo(coord.x, coord.y, 1.15)
    }
    setEnteringId(lvl.id)
    setTimeout(() => {
      setEnteringId(null)
      onSelectLevel(lvl)
    }, 320)
  }

  // Compute CSS transform so (camera.wx, camera.wy) sits at center of viewport
  const vw = containerRef.current?.clientWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1280)
  const vh = containerRef.current?.clientHeight ?? (typeof window !== 'undefined' ? window.innerHeight : 720)
  const translateX = vw / 2 - camera.wx * camera.zoom
  const translateY = vh / 2 - camera.wy * camera.zoom

  // Build 5 Grove path SVG polylines
  const grovePaths = WORLD_REGIONS.map((region) => {
    const start = (region.order - 1) * 20 + 1
    const pts: string[] = []
    for (let n = start; n < start + 20; n++) {
      const p = WORLD_LEVEL_COORDS[n]
      if (p) pts.push(`${p.x},${p.y}`)
    }
    return { id: region.id, color: region.accentColor, points: pts.join(' ') }
  })

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-[#030f0a] select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* Interactive Camera World Stage */}
      <motion.div
        className="absolute top-0 left-0 origin-top-left"
        animate={{
          x: translateX,
          y: translateY,
          scale: enteringId ? camera.zoom * 1.12 : camera.zoom,
          opacity: enteringId ? 0.45 : 1,
        }}
        transition={
          dragging
            ? { duration: 0 }
            : { type: 'spring', stiffness: 130, damping: 22 }
        }
        style={{ width: 2400, height: 1800 }}
      >
        {/* Detailed Organic Ancient Tree Artwork */}
        <LivingTreeArtwork treeGrowthStage={treeGrowthStage} fruitsEarned={player.fruits} />

        {/* Glowing Organic Path Trails Connecting All 100 Levels */}
        <svg viewBox="0 0 2400 1800" className="absolute inset-0 w-full h-full pointer-events-none">
          {grovePaths.map((gp) => (
            <g key={gp.id}>
              <polyline
                points={gp.points}
                fill="none"
                stroke="#1c110a"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
              <polyline
                points={gp.points}
                fill="none"
                stroke={gp.color}
                strokeWidth="3.5"
                strokeDasharray="8 10"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.55"
              />
            </g>
          ))}
        </svg>

        {/* All 100 Interactive Level Nodes */}
        {ALL_LEVELS.map((lvl) => {
          const coord = WORLD_LEVEL_COORDS[lvl.number]
          if (!coord) return null
          const status = getLevelStatus(lvl.id)
          const isBoss = lvl.nodeType === 'boss'
          const isCurrent = status === 'current'
          const isCompleted = status === 'completed'
          const isLocked = status === 'locked'

          return (
            <div
              key={lvl.id}
              style={{ left: coord.x, top: coord.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            >
              {/* Buddy stands right beside the Current Level on the Tree! */}
              {isCurrent && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -top-24 -left-16 z-20 pointer-events-auto cursor-pointer"
                  onClick={() => handleLevelClick(lvl)}
                  title="Buddy — Click to play current mission!"
                >
                  <BuddyCharacter mood="happy" size="md" />
                </motion.div>
              )}

              <motion.button
                whileHover={!isLocked ? { scale: 1.22 } : { scale: 1.06 }}
                whileTap={!isLocked ? { scale: 0.92 } : undefined}
                onMouseEnter={() => setHoveredLevel(lvl)}
                onMouseLeave={() => setHoveredLevel((curr) => (curr?.id === lvl.id ? null : curr))}
                onClick={() => handleLevelClick(lvl)}
                aria-label={`Level ${lvl.number}: ${lvl.title}`}
                className={`relative flex items-center justify-center rounded-full font-display font-bold transition-shadow cursor-pointer focus:outline-none ${
                  isBoss
                    ? 'w-14 h-14 text-sm border-3'
                    : isCurrent
                      ? 'w-11 h-11 text-xs border-3'
                      : 'w-8 h-8 text-[11px] border-2'
                } ${
                  isCompleted
                    ? 'bg-gradient-to-b from-[#2e8b57] to-[#145333] border-[#d4af37] text-[#fef3c7] shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                    : isCurrent
                      ? 'bg-gradient-to-b from-[#f5c451] to-[#c68a1a] border-[#fffbeb] text-[#1b1404] shadow-[0_0_24px_rgba(245,196,81,0.85)]'
                      : isLocked
                        ? 'bg-[#12261c]/90 border-[#284737] text-[#6a8f7b] cursor-not-allowed'
                        : 'bg-gradient-to-b from-[#583520] to-[#361e10] border-[#c49a6c] text-[#fef3c7]'
                }`}
              >
                {isBoss ? (
                  <Crown className="w-5 h-5" />
                ) : isCompleted ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : isLocked ? (
                  <Lock className="w-3 h-3 opacity-70" />
                ) : (
                  lvl.number
                )}

                {isBoss && (
                  <span className="absolute -bottom-2 px-1.5 py-0.2 rounded-full bg-[#1a1108] border border-[#d4af37] text-[9px] font-mono text-[#fde68a]">
                    {lvl.number}
                  </span>
                )}

                {isCurrent && (
                  <span className="absolute inset-0 rounded-full animate-ping bg-amber-300/40 pointer-events-none" />
                )}
              </motion.button>
            </div>
          )
        })}
      </motion.div>

      {/* Hover Quest Tooltip (Only appears when hovering a node — zero static clutter!) */}
      <AnimatePresence>
        {hoveredLevel && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-30 rounded-2xl bg-[#102419]/95 border border-[#c49a6c]/55 px-4 py-2.5 shadow-2xl text-center max-w-xs"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#e5b85b]">
              Lv.{hoveredLevel.number} • {hoveredLevel.chapterTitle}
            </div>
            <div className="font-display font-bold text-sm text-[#f5f0e1]">
              {hoveredLevel.title}
            </div>
            <div className="text-[11px] text-[#a7cbb6]">{hoveredLevel.subtitle}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Minimal Grove Compass + Active Quest Trigger */}
      <div className="fixed bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Grove Camera Compass */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#0b1f15]/90 border border-[#3a5e49]/70 px-2 py-1.5 shadow-2xl">
          <button
            onClick={() => {
              soundEngine.click()
              glideTo(1200, 900, 0.44)
            }}
            title="Full Tree View"
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#d4e7dc] hover:bg-[#193b29] cursor-pointer"
          >
            Full Tree
          </button>
          {(Object.keys(GROVE_CAMERA_TARGETS) as RegionId[]).map((rid) => {
            const t = GROVE_CAMERA_TARGETS[rid]
            return (
              <button
                key={rid}
                onClick={() => {
                  soundEngine.click()
                  glideTo(t.x, t.y, t.zoom)
                }}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#d4e7dc] hover:bg-[#193b29] hover:text-[#fde68a] transition cursor-pointer"
              >
                {t.label}
              </button>
            )
          })}
        </div>

        {/* Right: Zoom Controls + Integrated Active Mission Action */}
        <div className="pointer-events-auto flex items-center gap-2 ml-auto">
          <div className="hidden sm:flex items-center gap-1 rounded-full bg-[#0b1f15]/90 border border-[#3a5e49]/70 p-1 shadow-xl">
            <button
              onClick={() => {
                soundEngine.click()
                setCamera((c) => ({ ...c, zoom: Math.min(1.45, Number((c.zoom + 0.16).toFixed(2))) }))
              }}
              title="Zoom In"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#d4e7dc] hover:bg-[#193b29] cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                soundEngine.click()
                setCamera((c) => ({ ...c, zoom: Math.max(0.42, Number((c.zoom - 0.16).toFixed(2))) }))
              }}
              title="Zoom Out"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#d4e7dc] hover:bg-[#193b29] cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                soundEngine.click()
                glideTo(nextCoord.x, nextCoord.y, 0.9)
              }}
              title="Find Buddy"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#fde68a] hover:bg-[#193b29] cursor-pointer"
            >
              <Compass className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => handleLevelClick(nextLevel)}
            className="game-btn flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#e5b85b] to-[#c48d28] text-[#1b1404] pl-3 pr-5 py-2 shadow-[0_4px_0_#8a5e14,0_12px_24px_rgba(0,0,0,0.45)] cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#1b1404]/15 flex items-center justify-center">
              <Play className="w-3.5 h-3.5 fill-current" />
            </span>
            <span className="font-display font-bold text-xs sm:text-sm">
              Lv.{nextLevel.number}: {nextLevel.title}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
