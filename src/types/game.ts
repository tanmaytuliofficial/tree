export type RegionId =
  | 'roots'
  | 'circuit-grove'
  | 'code-branch'
  | 'ai-grove'
  | 'robotics-realm'

export type LevelNodeType =
  | 'lesson'
  | 'experiment'
  | 'quiz'
  | 'boss'
  | 'project'
  | 'checkpoint'

export type LevelStatus = 'completed' | 'current' | 'available' | 'locked'

export type BuddyMood =
  | 'idle'
  | 'happy'
  | 'thinking'
  | 'confused'
  | 'celebrating'
  | 'teaching'
  | 'walking'

export interface StoryBeat {
  mood: BuddyMood
  speaker: 'Buddy'
  text: string
}

export interface DemoConfig {
  kind:
    | 'electron-flow'
    | 'circuit-switch'
    | 'resistor-safety'
    | 'series-parallel'
    | 'gpio-signal'
    | 'sensor-threshold'
    | 'binary-bits'
    | 'logic-gate'
    | 'neural-weights'
    | 'robot-motors'
  title: string
  caption: string
}

export interface MultipleChoiceActivity {
  type: 'multiple_choice' | 'predict_output' | 'find_mistake'
  prompt: string
  codeSnippet?: string
  options: {
    id: string
    label: string
    isCorrect: boolean
    buddyFeedback: string
  }[]
}

export interface MatchPairActivity {
  type: 'match_component'
  prompt: string
  pairs: {
    id: string
    left: string
    right: string
  }[]
  buddySuccess: string
}

export interface ArrangeSequenceActivity {
  type: 'arrange_sequence' | 'drag_drop'
  prompt: string
  items: {
    id: string
    label: string
    correctOrder: number
  }[]
  buddySuccess: string
  buddyHint: string
}

export interface BreadboardActivity {
  type: 'circuit_breadboard' | 'practical_project'
  prompt: string
  goalDescription: string
  requireResistor: boolean
  requireLed: boolean
  requireEsp32?: boolean
  buddySuccess: string
}

export interface CodeEsp32Activity {
  type: 'code_completion' | 'debugging'
  prompt: string
  starterCode: string
  targetPin: number
  expectedMode: 'blink' | 'sensor-threshold' | 'steady-on'
  hint: string
  buddySuccess: string
}

export interface CodeSandboxActivity {
  type: 'code_sandbox'
  language: 'python' | 'javascript' | 'html'
  prompt: string
  starterCode: string
  requiredPattern: string
  expectedOutputHint: string
  buddySuccess: string
}

export interface AiLabActivity {
  type: 'ai_lab'
  mode: 'data-clean' | 'classifier' | 'prompt-craft'
  prompt: string
  goalText: string
  buddySuccess: string
}

export interface RoboticsLabActivity {
  type: 'robotics_lab'
  mode: 'move-goal' | 'obstacle-avoid' | 'smart-system'
  prompt: string
  goalText: string
  buddySuccess: string
}

export type LevelActivity =
  | MultipleChoiceActivity
  | MatchPairActivity
  | ArrangeSequenceActivity
  | BreadboardActivity
  | CodeEsp32Activity
  | CodeSandboxActivity
  | AiLabActivity
  | RoboticsLabActivity

export interface GameLevel {
  id: string
  regionId: RegionId
  chapterId: string
  chapterTitle: string
  number: number // 1..100
  title: string
  subtitle: string
  nodeType: LevelNodeType
  learningObjective: string
  xpReward: number
  seedReward: number
  fruitReward?: string
  badgeReward?: string
  mapPos: { x: number; y: number } // 0..1000 x 0..640
  storyIntro: StoryBeat[]
  demo?: DemoConfig
  activity: LevelActivity
  challenge: LevelActivity
  celebrationText: string
  nextTeaser: string
}

export interface RegionInfo {
  id: RegionId
  order: number
  title: string
  subtitle: string
  levelRange: string
  description: string
  unlockedByDefault: boolean
  treeAnchor: { x: number; y: number }
  accentColor: string
  bgGradient: string
  badgeName: string
  fruitName: string
}

export interface AchievementDef {
  id: string
  title: string
  description: string
  xpBonus: number
}

export interface DailyQuestDef {
  id: string
  title: string
  description: string
  target: number
  xpReward: number
  seedReward: number
}

export interface ForestProject {
  id: string
  title: string
  category: 'Circuit' | 'Code' | 'AI' | 'Robotics'
  description: string
  author: string
  createdAt: string
}

export interface PlayerState {
  playerName: string
  hasSeenIntro: boolean
  xp: number
  hearts: number
  maxHearts: number
  streakDays: number
  seeds: number
  fruits: string[]
  completedLevels: string[]
  levelStars: Record<string, number>
  unlockedRegions: RegionId[]
  unlockedBadges: string[]
  dailyQuestProgress: Record<string, number>
  completedQuests: string[]
  creatorModeUnlocked: boolean
  publishedProjects: ForestProject[]
  explorerUnlockAll: boolean
  soundEnabled: boolean
  ambienceEnabled: boolean
  lastSavedAt: string
}
