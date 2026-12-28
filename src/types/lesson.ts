import type { BuddyMood } from '@/components/BuddyCharacter'

export interface TeachSlide {
  mood: BuddyMood
  title: string
  body: string
  example: string
}

export interface PredictStep {
  kind: 'predict'
  prompt: string
  snippet: string
  options: { id: string; label: string; isCorrect: boolean; feedback: string }[]
}

export interface FixBugStep {
  kind: 'fix'
  prompt: string
  buggyCode: string
  options: { id: string; label: string; isCorrect: boolean; feedback: string }[]
}

export interface ArrangeStep {
  kind: 'arrange'
  prompt: string
  items: { id: string; label: string; correctOrder: number }[]
}

export type BiteSizeStep = PredictStep | FixBugStep | ArrangeStep

export interface LessonTestResult {
  id: string
  label: string
  passed: boolean
  message: string
}

export interface LessonContent {
  id: string
  code: string
  title: string
  moduleLabel: string
  objective: string
  explanation: string
  xpReward: number
  noSolutionBonusXp: number
  teachSlides: TeachSlide[]
  quickChecks: BiteSizeStep[]
  starterCode: string
  solutionCode: string
  solutionReasoning: string
  hints: [string, string, string]
  taskPrompt: string
  bonusPrompt: string
  runTests: (code: string) => {
    results: LessonTestResult[]
    bonusPassed: boolean
  }
}
