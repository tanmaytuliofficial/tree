import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Compass, Lock, Play, Rocket, Shield, Star, Trophy, ArrowRight } from 'lucide-react'
import { WEB_FOUNDATIONS_NODES, LOCKED_BRANCHES, type TreeNodeState } from '@/data/treeData'
import { TreeSvgArt } from '@/components/world/TreeSvgArt'
import { BuddyCharacter } from '@/components/BuddyCharacter'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function WorldPage() {
  const navigate = useNavigate()
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({})

  // Phase 1 interactive demo state: Buddy starts on Node 01 and can hop to Node 02
  const [currentIdx, setCurrentIdx] = useState<number>(WEB_FOUNDATIONS_NODES.length - 1) // wf-01
  const [isHopping, setIsHopping] = useState(false)

  const bottomUp = [...WEB_FOUNDATIONS_NODES].reverse()
  const currentNode = WEB_FOUNDATIONS_NODES[currentIdx]

  const getNodeState = (nodeId: string): { state: TreeNodeState; stars: number } => {
    const posInClimb = bottomUp.findIndex((n) => n.id === nodeId)
    const currentClimb = bottomUp.findIndex((n) => n.id === currentNode.id)
    if (posInClimb < currentClimb) {
      return { state: posInClimb === 0 ? 'mastered' : 'done', stars: posInClimb === 0 ? 3 : 2 }
    }
    if (posInClimb === currentClimb) return { state: 'current', stars: 0 }
    return { state: 'locked', stars: 0 }
  }

  const completedCount = bottomUp.findIndex((n) => n.id === currentNode.id)

  const scrollToBuddy = (behavior: ScrollBehavior = 'smooth') => {
    const el = nodeRefs.current[currentNode.id]
    if (el) {
      el.scrollIntoView({ behavior, block: 'center' })
    }
  }

  // Camera opens on the current level
  useEffect(() => {
    const timer = setTimeout(() => scrollToBuddy('auto'), 60)
    return () => clearTimeout(timer)
  }, [])

  // Demo: Watch Buddy hop between Level 01 and Level 02
  const handleToggleBuddyStep = () => {
    setIsHopping(true)
    const wf01Idx = WEB_FOUNDATIONS_NODES.findIndex((n) => n.id === 'wf-01')
    const wf02Idx = WEB_FOUNDATIONS_NODES.findIndex((n) => n.id === 'wf-02')
    const nextIdx = currentIdx === wf01Idx ? wf02Idx : wf01Idx
    setCurrentIdx(nextIdx)
    setTimeout(() => {
      setIsHopping(false)
      const targetId = WEB_FOUNDATIONS_NODES[nextIdx].id
      nodeRefs.current[targetId]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 550)
  }

  return (
    <div className="relative w-full overflow-x-hidden">
      {/* World Stage: 2100px vertical climb, centered max-w-4xl on desktop, full width on 360px phone */}
      <div className="relative mx-auto w-full max-w-4xl h-[2100px] overflow-hidden sm:rounded-[12px] sm:border sm:border-[var(--border)]">
        <TreeSvgArt completedCount={completedCount} />

        {/* Zone Labels (Subtle integrated environmental headers) */}
        <div className="absolute top-6 left-4 sm:left-6 z-10 pointer-events-none">
          <Badge tone="accent">Crown · Git & Deploy</Badge>
        </div>
        <div className="absolute top-[460px] left-4 sm:left-6 z-10 pointer-events-none">
          <Badge tone="neutral">High Boughs · JavaScript</Badge>
        </div>
        <div className="absolute top-[920px] left-4 sm:left-6 z-10 pointer-events-none">
          <Badge tone="neutral">Mid-Trunk · CSS & Project 1</Badge>
        </div>
        <div className="absolute top-[1480px] left-4 sm:left-6 z-10 pointer-events-none">
          <Badge tone="neutral">Roots · HTML Foundations</Badge>
        </div>

        {/* Locked Branch Track Stubs ("Coming soon") */}
        {LOCKED_BRANCHES.map((branch) => (
          <div
            key={branch.id}
            style={{ top: branch.yPx }}
            className={`absolute z-10 ${
              branch.side === 'left' ? 'left-3 sm:left-6' : 'right-3 sm:right-6'
            }`}
          >
            <div
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
              }}
              className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-xs shadow-sm max-w-[140px] sm:max-w-none"
            >
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <div className="min-w-0">
                <div className="font-medium truncate text-[var(--text)]">{branch.title}</div>
                <div className="text-[10px]">Coming soon</div>
              </div>
            </div>
          </div>
        ))}

        {/* Hackathon Arena Landmark on the Tree */}
        <Link
          to="/arena"
          style={{ top: 1185 }}
          className="absolute right-3 sm:right-8 z-10 group"
        >
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--accent)',
            }}
            className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 shadow-lg transition-transform duration-150 group-hover:scale-[1.03]"
          >
            <div
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
            >
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text)]">Hackathon Arena</div>
              <div style={{ color: 'var(--muted)' }} className="text-[11px]">
                Solo Practice Sprints
              </div>
            </div>
          </div>
        </Link>

        {/* Buddy Character Standing on the Current Node (Animated hop between levels!) */}
        <motion.div
          className="absolute z-20 pointer-events-none"
          initial={false}
          animate={{
            left: `${currentNode.xPct}%`,
            top: currentNode.yPx - 58,
          }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <BuddyCharacter mood={isHopping ? 'walking' : 'happy'} size="sm" />
        </motion.div>

        {/* All 17 Web Foundations Nodes Along the Trunk */}
        {WEB_FOUNDATIONS_NODES.map((node) => {
          const { state, stars } = getNodeState(node.id)
          const isCurrent = state === 'current'
          const isDone = state === 'done' || state === 'mastered'
          const isLocked = state === 'locked'
          const isSpecial = node.kind !== 'lesson'

          return (
            <div
              key={node.id}
              ref={(el) => {
                nodeRefs.current[node.id] = el
              }}
              style={{ left: `${node.xPct}%`, top: node.yPx }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
            >
              <button
                onClick={() => {
                  if (!isLocked) navigate('/level')
                }}
                aria-label={`${node.code}: ${node.title} (${state})`}
                style={{
                  backgroundColor: isCurrent
                    ? 'var(--accent)'
                    : isDone
                      ? '#1f6f46'
                      : 'var(--surface)',
                  color: isCurrent
                    ? 'var(--accent-fg)'
                    : isDone
                      ? '#E8EDE9'
                      : 'var(--muted)',
                  border: `3px solid ${
                    isCurrent ? '#E8EDE9' : isDone ? 'var(--accent)' : 'var(--border)'
                  }`,
                }}
                className={`relative flex items-center justify-center rounded-full font-mono font-bold transition-transform duration-150 ${
                  isSpecial ? 'w-14 h-14 text-sm' : 'w-12 h-12 text-xs'
                } ${isLocked ? 'cursor-not-allowed opacity-85' : 'cursor-pointer hover:scale-110'}`}
              >
                {isCurrent && (
                  <span
                    style={{ border: '2px solid var(--accent)' }}
                    className="absolute -inset-1.5 rounded-full animate-ping opacity-55 pointer-events-none"
                  />
                )}
                {isDone ? (
                  <Check className="w-5 h-5 stroke-[2.5]" />
                ) : isCurrent ? (
                  <Play className="w-5 h-5 fill-current" />
                ) : node.kind === 'boss' ? (
                  <Shield className="w-4 h-4" />
                ) : node.kind === 'project' ? (
                  <Rocket className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}

                <span
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                  className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full text-[10px] leading-none"
                >
                  {node.code}
                </span>
              </button>

              {/* Stars for mastered/done nodes */}
              {isDone && (
                <div className="flex items-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className="w-3 h-3"
                      style={{
                        color: s <= stars ? '#fbbf24' : 'var(--border)',
                        fill: s <= stars ? '#fbbf24' : 'transparent',
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Compact Node Title Pill */}
              <div
                style={{
                  backgroundColor: isCurrent ? 'var(--surface-elevated)' : 'var(--surface)',
                  border: `1px solid ${isCurrent ? 'var(--accent)' : 'var(--border)'}`,
                  color: isLocked ? 'var(--muted)' : 'var(--text)',
                }}
                className="mt-1 px-2.5 py-0.5 rounded-[6px] text-[11px] font-medium whitespace-nowrap shadow-sm"
              >
                {node.title}
              </div>
            </div>
          )
        })}
      </div>

      {/* Floating Bottom Controls: Back to Buddy + Phase 1 Demo Hop + Enter Current Level */}
      <div className="fixed bottom-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none max-w-4xl mx-auto">
        <div className="pointer-events-auto flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => scrollToBuddy('smooth')}>
            <Compass className="w-3.5 h-3.5" /> Back to Buddy
          </Button>
          <Button variant="secondary" size="sm" onClick={handleToggleBuddyStep}>
            {currentNode.id === 'wf-01' ? 'Demo: Hop to 02' : 'Demo: Back to 01'}
          </Button>
        </div>

        <Link to="/lesson" className="pointer-events-auto ml-auto">
          <Button size="sm">
            Open {currentNode.code}: {currentNode.title} <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
