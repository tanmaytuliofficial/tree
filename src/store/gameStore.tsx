import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { ForestProject, LevelStatus, PlayerState, RegionId } from '@/types/game'
import { ALL_LEVELS, DAILY_QUESTS } from '@/data/allLevels'
import { syncProgressToSupabase } from '@/lib/supabase'

const STORAGE_KEY = 'hacklab_tree_player_v2'
const PLAYER_UUID_KEY = 'hacklab_tree_player_uuid_v1'

const DEFAULT_FOREST_PROJECTS: ForestProject[] = [
  {
    id: 'fp-1',
    title: 'Solar Canopy Lantern',
    category: 'Circuit',
    description: 'ESP32 + LDR light sensor that wakes up forest lanterns at dusk.',
    author: 'Buddy',
    createdAt: '2026-12-15',
  },
  {
    id: 'fp-2',
    title: 'Berry Classifier AI',
    category: 'AI',
    description: 'Trained a sweetness threshold model to sort wild forest berries.',
    author: 'HackLab',
    createdAt: '2026-12-15',
  },
]

const DEFAULT_STATE: PlayerState = {
  playerName: 'Explorer',
  hasSeenIntro: false,
  xp: 0,
  hearts: 5,
  maxHearts: 5,
  streakDays: 1,
  seeds: 3,
  fruits: [],
  completedLevels: [],
  levelStars: {},
  unlockedRegions: ['roots'],
  unlockedBadges: [],
  dailyQuestProgress: {},
  completedQuests: [],
  creatorModeUnlocked: false,
  publishedProjects: DEFAULT_FOREST_PROJECTS,
  explorerUnlockAll: false,
  soundEnabled: true,
  ambienceEnabled: false,
  lastSavedAt: new Date().toISOString(),
}

function getOrCreatePlayerUuid(): string {
  try {
    const existing = localStorage.getItem(PLAYER_UUID_KEY)
    if (existing) return existing
    const created = crypto.randomUUID ? crypto.randomUUID() : `tree-${Date.now()}`
    localStorage.setItem(PLAYER_UUID_KEY, created)
    return created
  } catch {
    return 'local-explorer'
  }
}

function loadState(): PlayerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<PlayerState>
    return {
      ...DEFAULT_STATE,
      ...parsed,
      unlockedRegions: parsed.unlockedRegions?.length
        ? parsed.unlockedRegions
        : DEFAULT_STATE.unlockedRegions,
      publishedProjects: parsed.publishedProjects?.length
        ? parsed.publishedProjects
        : DEFAULT_FOREST_PROJECTS,
    }
  } catch {
    return DEFAULT_STATE
  }
}

interface GameContextValue {
  player: PlayerState
  treeGrowthStage: number
  playerRankTitle: string
  markIntroSeen: () => void
  setPlayerName: (name: string) => void
  toggleSound: () => void
  toggleAmbience: () => void
  toggleExplorerUnlockAll: () => void
  loseHeart: () => void
  restoreHearts: () => void
  isRegionUnlocked: (regionId: RegionId) => boolean
  getLevelStatus: (levelId: string) => LevelStatus
  getNextAvailableLevelId: () => string
  completeLevel: (params: {
    levelId: string
    xpEarned: number
    seedsEarned: number
    stars: number
    fruitReward?: string
    badgeReward?: string
  }) => void
  incrementQuest: (questId: string, amount?: number) => void
  publishForestProject: (proj: Omit<ForestProject, 'id' | 'author' | 'createdAt'>) => void
  resetProgress: () => void
}

const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayer] = useState<PlayerState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(player))
    } catch {
      // ignore
    }
  }, [player])

  const completedCount = player.completedLevels.length
  const treeGrowthStage = Math.min(6, 1 + Math.floor(completedCount / 18))

  const playerRankTitle =
    completedCount >= 100
      ? 'TREE Master'
      : completedCount >= 80
        ? 'Robotics Architect'
        : completedCount >= 60
          ? 'AI Canopy Sage'
          : completedCount >= 40
            ? 'Code Branch Weaver'
            : completedCount >= 20
              ? 'Spark Tinkerer'
              : 'Root Seeker'

  const syncRemote = useCallback((next: PlayerState) => {
    const uuid = getOrCreatePlayerUuid()
    const stage = Math.min(6, 1 + Math.floor(next.completedLevels.length / 18))
    void syncProgressToSupabase(uuid, {
      display_name: next.playerName,
      xp: next.xp,
      hearts: next.hearts,
      streak_days: next.streakDays,
      seeds: next.seeds,
      fruits: next.fruits.length,
      tree_growth_stage: stage,
    })
  }, [])

  const markIntroSeen = useCallback(() => {
    setPlayer((prev) => ({ ...prev, hasSeenIntro: true, lastSavedAt: new Date().toISOString() }))
  }, [])

  const setPlayerName = useCallback(
    (name: string) => {
      const trimmed = name.trim() || 'Explorer'
      setPlayer((prev) => {
        const next = { ...prev, playerName: trimmed, lastSavedAt: new Date().toISOString() }
        syncRemote(next)
        return next
      })
    },
    [syncRemote]
  )

  const toggleSound = useCallback(() => {
    setPlayer((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
  }, [])

  const toggleAmbience = useCallback(() => {
    setPlayer((prev) => ({ ...prev, ambienceEnabled: !prev.ambienceEnabled }))
  }, [])

  const toggleExplorerUnlockAll = useCallback(() => {
    setPlayer((prev) => ({ ...prev, explorerUnlockAll: !prev.explorerUnlockAll }))
  }, [])

  const loseHeart = useCallback(() => {
    setPlayer((prev) => ({ ...prev, hearts: Math.max(1, prev.hearts - 1) }))
  }, [])

  const restoreHearts = useCallback(() => {
    setPlayer((prev) => ({ ...prev, hearts: prev.maxHearts }))
  }, [])

  const isRegionUnlocked = useCallback(
    (regionId: RegionId) => {
      if (player.explorerUnlockAll) return true
      return player.unlockedRegions.includes(regionId)
    },
    [player.explorerUnlockAll, player.unlockedRegions]
  )

  const getNextAvailableLevelId = useCallback(() => {
    for (const lvl of ALL_LEVELS) {
      if (!player.completedLevels.includes(lvl.id)) {
        return lvl.id
      }
    }
    return ALL_LEVELS[ALL_LEVELS.length - 1].id
  }, [player.completedLevels])

  const getLevelStatus = useCallback(
    (levelId: string): LevelStatus => {
      if (player.completedLevels.includes(levelId)) return 'completed'
      const nextId = getNextAvailableLevelId()
      if (levelId === nextId) return 'current'
      if (player.explorerUnlockAll) return 'available'
      const idx = ALL_LEVELS.findIndex((l) => l.id === levelId)
      const nextIdx = ALL_LEVELS.findIndex((l) => l.id === nextId)
      if (idx >= 0 && idx <= nextIdx) return 'available'
      return 'locked'
    },
    [player.completedLevels, player.explorerUnlockAll, getNextAvailableLevelId]
  )

  const completeLevel = useCallback(
    ({
      levelId,
      xpEarned,
      seedsEarned,
      stars,
      fruitReward,
      badgeReward,
    }: {
      levelId: string
      xpEarned: number
      seedsEarned: number
      stars: number
      fruitReward?: string
      badgeReward?: string
    }) => {
      setPlayer((prev) => {
        const alreadyDone = prev.completedLevels.includes(levelId)
        const completedLevels = alreadyDone ? prev.completedLevels : [...prev.completedLevels, levelId]
        const prevStars = prev.levelStars[levelId] ?? 0
        const levelStars = { ...prev.levelStars, [levelId]: Math.max(prevStars, stars) }

        const fruits =
          fruitReward && !prev.fruits.includes(fruitReward)
            ? [...prev.fruits, fruitReward]
            : prev.fruits

        const unlockedBadges =
          badgeReward && !prev.unlockedBadges.includes(badgeReward)
            ? [...prev.unlockedBadges, badgeReward]
            : prev.unlockedBadges

        const unlockedRegions: RegionId[] = [...prev.unlockedRegions]
        if (completedLevels.includes('lvl-20') && !unlockedRegions.includes('circuit-grove')) {
          unlockedRegions.push('circuit-grove')
        }
        if (completedLevels.includes('lvl-40') && !unlockedRegions.includes('code-branch')) {
          unlockedRegions.push('code-branch')
        }
        if (completedLevels.includes('lvl-60') && !unlockedRegions.includes('ai-grove')) {
          unlockedRegions.push('ai-grove')
        }
        if (completedLevels.includes('lvl-80') && !unlockedRegions.includes('robotics-realm')) {
          unlockedRegions.push('robotics-realm')
        }

        const creatorModeUnlocked = prev.creatorModeUnlocked || completedLevels.includes('lvl-100')

        const dqProg = { ...prev.dailyQuestProgress }
        const completedQuests = [...prev.completedQuests]
        let questBonusXp = 0
        let questBonusSeeds = 0

        const levelQuest = DAILY_QUESTS.find((q) => q.id === 'dq-complete-1')
        if (levelQuest && !completedQuests.includes(levelQuest.id)) {
          const nextCount = (dqProg[levelQuest.id] ?? 0) + 1
          dqProg[levelQuest.id] = nextCount
          if (nextCount >= levelQuest.target) {
            completedQuests.push(levelQuest.id)
            questBonusXp += levelQuest.xpReward
            questBonusSeeds += levelQuest.seedReward
          }
        }

        const next: PlayerState = {
          ...prev,
          xp: prev.xp + (alreadyDone ? Math.round(xpEarned * 0.25) : xpEarned) + questBonusXp,
          seeds: prev.seeds + (alreadyDone ? 0 : seedsEarned) + questBonusSeeds,
          hearts: prev.maxHearts,
          completedLevels,
          levelStars,
          fruits,
          unlockedBadges,
          unlockedRegions,
          creatorModeUnlocked,
          dailyQuestProgress: dqProg,
          completedQuests,
          lastSavedAt: new Date().toISOString(),
        }
        syncRemote(next)
        return next
      })
    },
    [syncRemote]
  )

  const incrementQuest = useCallback((questId: string, amount = 1) => {
    setPlayer((prev) => {
      if (prev.completedQuests.includes(questId)) return prev
      const quest = DAILY_QUESTS.find((q) => q.id === questId)
      if (!quest) return prev
      const nextCount = (prev.dailyQuestProgress[questId] ?? 0) + amount
      const dqProg = { ...prev.dailyQuestProgress, [questId]: nextCount }
      const completedQuests = [...prev.completedQuests]
      let xp = prev.xp
      let seeds = prev.seeds
      if (nextCount >= quest.target) {
        completedQuests.push(questId)
        xp += quest.xpReward
        seeds += quest.seedReward
      }
      return { ...prev, xp, seeds, dailyQuestProgress: dqProg, completedQuests }
    })
  }, [])

  const publishForestProject = useCallback(
    (proj: Omit<ForestProject, 'id' | 'author' | 'createdAt'>) => {
      setPlayer((prev) => ({
        ...prev,
        xp: prev.xp + 50,
        publishedProjects: [
          {
            ...proj,
            id: `fp-${Date.now()}`,
            author: prev.playerName,
            createdAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.publishedProjects,
        ],
      }))
    },
    []
  )

  const resetProgress = useCallback(() => {
    setPlayer({ ...DEFAULT_STATE, hasSeenIntro: true, lastSavedAt: new Date().toISOString() })
  }, [])

  return (
    <GameContext.Provider
      value={{
        player,
        treeGrowthStage,
        playerRankTitle,
        markIntroSeen,
        setPlayerName,
        toggleSound,
        toggleAmbience,
        toggleExplorerUnlockAll,
        loseHeart,
        restoreHearts,
        isRegionUnlocked,
        getLevelStatus,
        getNextAvailableLevelId,
        completeLevel,
        incrementQuest,
        publishForestProject,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}
