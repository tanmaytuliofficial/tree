import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { WEB_FOUNDATIONS_NODES, type TreeNodeState } from '@/data/treeData'

export type PlayerRank = 'Seed' | 'Sprout' | 'Sapling' | 'Tree' | 'Guardian'

interface ProgressState {
  xp: number
  streakDays: number
  streakFreezes: number
  lastActiveDate: string | null
  dailyQuestDoneDate: string | null
  completedNodes: Record<string, number> // nodeId -> stars (1..3)
  muted: boolean
  recentlyUnlockedNodeId: string | null
}

const STORAGE_KEY = 'hacklab_tree_v2_progress'

function getLocalDateKey(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  streakDays: 0,
  streakFreezes: 1,
  lastActiveDate: null,
  dailyQuestDoneDate: null,
  completedNodes: {},
  muted: false,
  recentlyUnlockedNodeId: null,
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    return { ...DEFAULT_PROGRESS, ...(JSON.parse(raw) as Partial<ProgressState>) }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function getRankFromXp(xp: number): PlayerRank {
  if (xp >= 600) return 'Guardian'
  if (xp >= 350) return 'Tree'
  if (xp >= 180) return 'Sapling'
  if (xp >= 50) return 'Sprout'
  return 'Seed'
}

interface ProgressContextValue {
  progress: ProgressState
  rank: PlayerRank
  currentNodeId: string
  getNodeState: (nodeId: string) => { state: TreeNodeState; stars: number }
  completeLesson: (params: { nodeId: string; stars: number; xpEarned: number }) => {
    awardedXp: number
    nextNodeId: string | null
  }
  toggleMute: () => void
  clearUnlockHighlight: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore
    }
  }, [progress])

  const bottomUp = [...WEB_FOUNDATIONS_NODES].reverse()

  const currentNodeId = (() => {
    for (const node of bottomUp) {
      if (!progress.completedNodes[node.id]) return node.id
    }
    return bottomUp[bottomUp.length - 1].id
  })()

  const getNodeState = useCallback(
    (nodeId: string): { state: TreeNodeState; stars: number } => {
      const stars = progress.completedNodes[nodeId] ?? 0
      if (stars >= 3) return { state: 'mastered', stars }
      if (stars >= 1) return { state: 'done', stars }
      if (nodeId === currentNodeId) return { state: 'current', stars: 0 }
      return { state: 'locked', stars: 0 }
    },
    [progress.completedNodes, currentNodeId]
  )

  const completeLesson = useCallback(
    ({ nodeId, stars, xpEarned }: { nodeId: string; stars: number; xpEarned: number }) => {
      const today = getLocalDateKey()
      const alreadyDone = Boolean(progress.completedNodes[nodeId])
      const awardedXp = alreadyDone ? 0 : xpEarned // Replaying a finished lesson gives no XP

      const idx = bottomUp.findIndex((n) => n.id === nodeId)
      const nextNodeId = idx >= 0 && idx + 1 < bottomUp.length ? bottomUp[idx + 1].id : null

      setProgress((prev) => {
        const prevStars = prev.completedNodes[nodeId] ?? 0
        const nextCompleted = {
          ...prev.completedNodes,
          [nodeId]: Math.max(prevStars, stars),
        }

        const streakDays =
          prev.lastActiveDate === today
            ? Math.max(1, prev.streakDays)
            : prev.streakDays + 1

        return {
          ...prev,
          xp: prev.xp + awardedXp,
          streakDays,
          lastActiveDate: today,
          dailyQuestDoneDate: today,
          completedNodes: nextCompleted,
          recentlyUnlockedNodeId: !alreadyDone ? nextNodeId : null,
        }
      })

      return { awardedXp, nextNodeId }
    },
    [progress.completedNodes, bottomUp]
  )

  const toggleMute = useCallback(() => {
    setProgress((prev) => ({ ...prev, muted: !prev.muted }))
  }, [])

  const clearUnlockHighlight = useCallback(() => {
    setProgress((prev) => ({ ...prev, recentlyUnlockedNodeId: null }))
  }, [])

  return (
    <ProgressContext.Provider
      value={{
        progress,
        rank: getRankFromXp(progress.xp),
        currentNodeId,
        getNodeState,
        completeLesson,
        toggleMute,
        clearUnlockHighlight,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
