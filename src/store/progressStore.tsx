import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { WEB_FOUNDATIONS_NODES, type TreeNodeState } from '@/data/treeData'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'

export type PlayerRank = 'Seed' | 'Sprout' | 'Sapling' | 'Tree' | 'Guardian'

export interface SubmittedSprint {
  id: string
  problemTitle: string
  duration: '6h' | '24h' | '48h'
  targetUser: string
  mustHaves: [string, string, string]
  pitchProblem: string
  pitchSolution: string
  repoUrl: string
  liveUrl: string
  rubricScores: Record<string, number>
  submittedAt: string
}

export interface BadgeDef {
  id: string
  title: string
  description: string
}

export const REAL_BADGES: BadgeDef[] = [
  { id: 'first-lesson', title: 'First Lesson Passed', description: 'Pass automated checks on your first lesson.' },
  { id: 'no-solution-solver', title: 'Independent Builder', description: 'Solve a lesson with 2+ stars without viewing the solution.' },
  { id: 'first-deploy', title: 'First Deploy', description: 'Complete Lesson 12 or Project 2 Capstone.' },
  { id: 'first-sprint', title: 'First Sprint Submitted', description: 'Submit a scoped project in the Hackathon Arena.' },
]

interface ProgressState {
  xp: number
  streakDays: number
  streakFreezes: number
  lastActiveDate: string | null
  dailyQuestDoneDate: string | null
  completedNodes: Record<string, number>
  badges: string[]
  submittedSprints: SubmittedSprint[]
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
  badges: [],
  submittedSprints: [],
  muted: false,
  recentlyUnlockedNodeId: null,
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      badges: parsed.badges ?? [],
      submittedSprints: parsed.submittedSprints ?? [],
    }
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
  syncing: boolean
  getNodeState: (nodeId: string) => { state: TreeNodeState; stars: number }
  completeLesson: (params: { nodeId: string; stars: number; xpEarned: number }) => {
    awardedXp: number
    nextNodeId: string | null
  }
  submitSprint: (sprint: Omit<SubmittedSprint, 'id' | 'submittedAt'>) => void
  toggleMute: () => void
  clearUnlockHighlight: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user, displayName } = useAuth()
  const [progress, setProgress] = useState<ProgressState>(loadProgress)
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore
    }
  }, [progress])

  useEffect(() => {
    if (!user || !supabase) return
    let active = true
    setSyncing(true)

    async function syncFromCloud() {
      if (!supabase || !user) return
      try {
        const [profileRes, lessonsRes] = await Promise.all([
          supabase.from('tree_profiles').select('*').eq('user_id', user.id).maybeSingle(),
          supabase.from('tree_lesson_progress').select('node_id, stars').eq('user_id', user.id),
        ])
        if (!active) return

        const cloudCompleted: Record<string, number> = {}
        if (lessonsRes.data) {
          for (const row of lessonsRes.data as { node_id: string; stars: number }[]) {
            cloudCompleted[row.node_id] = Math.max(cloudCompleted[row.node_id] ?? 0, row.stars)
          }
        }

        const cloudProfile = profileRes.data as {
          xp: number
          streak_days: number
          streak_freezes: number
          last_active_date: string | null
          daily_quest_done_date: string | null
        } | null

        setProgress((prev) => {
          const mergedNodes = { ...prev.completedNodes }
          for (const [k, v] of Object.entries(cloudCompleted)) {
            mergedNodes[k] = Math.max(mergedNodes[k] ?? 0, v)
          }
          return {
            ...prev,
            xp: Math.max(prev.xp, cloudProfile?.xp ?? 0),
            streakDays: Math.max(prev.streakDays, cloudProfile?.streak_days ?? 0),
            streakFreezes: cloudProfile?.streak_freezes ?? prev.streakFreezes,
            lastActiveDate: cloudProfile?.last_active_date ?? prev.lastActiveDate,
            dailyQuestDoneDate: cloudProfile?.daily_quest_done_date ?? prev.dailyQuestDoneDate,
            completedNodes: mergedNodes,
          }
        })
      } finally {
        if (active) setSyncing(false)
      }
    }

    void syncFromCloud()
    return () => {
      active = false
    }
  }, [user])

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
      const awardedXp = alreadyDone ? 0 : xpEarned

      const idx = bottomUp.findIndex((n) => n.id === nodeId)
      const nextNodeId = idx >= 0 && idx + 1 < bottomUp.length ? bottomUp[idx + 1].id : null

      const nextXp = progress.xp + awardedXp
      const nextStreak =
        progress.lastActiveDate === today ? Math.max(1, progress.streakDays) : progress.streakDays + 1
      const nextStars = Math.max(progress.completedNodes[nodeId] ?? 0, stars)

      const nextBadges = new Set(progress.badges)
      nextBadges.add('first-lesson')
      if (stars >= 2) nextBadges.add('no-solution-solver')
      if (nodeId === 'wf-12' || nodeId === 'wf-p2') nextBadges.add('first-deploy')

      setProgress((prev) => ({
        ...prev,
        xp: prev.xp + awardedXp,
        streakDays: nextStreak,
        lastActiveDate: today,
        dailyQuestDoneDate: today,
        completedNodes: { ...prev.completedNodes, [nodeId]: nextStars },
        badges: Array.from(nextBadges),
        recentlyUnlockedNodeId: !alreadyDone ? nextNodeId : null,
      }))

      if (user && supabase) {
        void supabase.from('tree_profiles').upsert(
          {
            user_id: user.id,
            display_name: displayName,
            xp: nextXp,
            streak_days: nextStreak,
            streak_freezes: progress.streakFreezes,
            last_active_date: today,
            daily_quest_done_date: today,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        )
        void supabase.from('tree_lesson_progress').upsert(
          {
            user_id: user.id,
            node_id: nodeId,
            stars: nextStars,
            completed_at: new Date().toISOString(),
          },
          { onConflict: 'user_id,node_id' }
        )
      }

      return { awardedXp, nextNodeId }
    },
    [progress, bottomUp, user, displayName]
  )

  const submitSprint = useCallback(
    (sprint: Omit<SubmittedSprint, 'id' | 'submittedAt'>) => {
      const today = getLocalDateKey()
      const nextXp = progress.xp + 120
      const nextStreak =
        progress.lastActiveDate === today ? Math.max(1, progress.streakDays) : progress.streakDays + 1

      const entry: SubmittedSprint = {
        ...sprint,
        id: `sprint-${Date.now()}`,
        submittedAt: today,
      }
      setProgress((prev) => {
        const nextBadges = Array.from(new Set([...prev.badges, 'first-sprint']))
        return {
          ...prev,
          xp: prev.xp + 120,
          streakDays: nextStreak,
          lastActiveDate: today,
          badges: nextBadges,
          submittedSprints: [entry, ...prev.submittedSprints],
        }
      })

      if (user && supabase) {
        void supabase.from('tree_profiles').upsert(
          {
            user_id: user.id,
            display_name: displayName,
            xp: nextXp,
            streak_days: nextStreak,
            streak_freezes: progress.streakFreezes,
            last_active_date: today,
            daily_quest_done_date: progress.dailyQuestDoneDate,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        )
      }
    },
    [progress, user, displayName]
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
        syncing,
        getNodeState,
        completeLesson,
        submitSprint,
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
