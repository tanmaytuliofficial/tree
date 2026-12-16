import type { AchievementDef, DailyQuestDef, GameLevel, RegionId, RegionInfo } from '@/types/game'
import { ROOTS_LEVELS } from './groves/rootsLevels'
import { CIRCUIT_GROVE_LEVELS } from './groves/circuitGroveLevels'
import { CODE_BRANCH_LEVELS } from './groves/codeBranchLevels'
import { AI_GROVE_LEVELS } from './groves/aiGroveLevels'
import { ROBOTICS_REALM_LEVELS } from './groves/roboticsRealmLevels'

export const WORLD_REGIONS: RegionInfo[] = [
  {
    id: 'roots',
    order: 1,
    title: 'Roots of Knowledge',
    subtitle: 'Foundation · Logic · Thinking',
    levelRange: 'Levels 1–20',
    description:
      'Learn how to think like a builder before learning how to code—logic, patterns, binary, and decomposition.',
    unlockedByDefault: true,
    treeAnchor: { x: 600, y: 585 },
    accentColor: '#f59e0b',
    bgGradient: 'radial-gradient(circle at 50% 20%, rgba(217,119,6,0.18), rgba(16,68,45,0.5) 45%, #05160e 90%)',
    badgeName: 'Roots Guardian',
    fruitName: 'Seed of Logic',
  },
  {
    id: 'circuit-grove',
    order: 2,
    title: 'Circuit Grove',
    subtitle: 'Electronics · Arduino · ESP32 · IoT',
    levelRange: 'Levels 21–40',
    description:
      'Turn knowledge into real-world electronic creations—breadboards, sensors, Arduino, ESP32, and IoT.',
    unlockedByDefault: false,
    treeAnchor: { x: 350, y: 455 },
    accentColor: '#fbbf24',
    bgGradient: 'radial-gradient(circle at 60% 20%, rgba(251,191,36,0.16), rgba(16,68,45,0.5) 45%, #05160e 90%)',
    badgeName: 'Master of Sparks',
    fruitName: 'Luminous Amber Fruit',
  },
  {
    id: 'code-branch',
    order: 3,
    title: 'Code Branch',
    subtitle: 'Python · Data · Web Kingdom',
    levelRange: 'Levels 41–60',
    description:
      'Learn to turn ideas into software—variables, Python, data structures, algorithms, HTML, CSS, and JS.',
    unlockedByDefault: false,
    treeAnchor: { x: 840, y: 410 },
    accentColor: '#34d399',
    bgGradient: 'radial-gradient(circle at 50% 20%, rgba(52,211,153,0.16), rgba(16,68,45,0.5) 45%, #05160e 90%)',
    badgeName: 'Code Guardian',
    fruitName: 'Emerald Syntax Fruit',
  },
  {
    id: 'ai-grove',
    order: 4,
    title: 'AI Grove',
    subtitle: 'Data · ML · Neural Nets · GenAI',
    levelRange: 'Levels 61–80',
    description:
      'Discover how machines learn, predict, and create—datasets, ML models, computer vision, and LLMs.',
    unlockedByDefault: false,
    treeAnchor: { x: 425, y: 245 },
    accentColor: '#a78bfa',
    bgGradient: 'radial-gradient(circle at 50% 20%, rgba(167,139,250,0.18), rgba(16,68,45,0.5) 45%, #05160e 90%)',
    badgeName: 'AI Guardian',
    fruitName: 'Starlight Neural Fruit',
  },
  {
    id: 'robotics-realm',
    order: 5,
    title: 'Robotics Realm',
    subtitle: 'Motors · Automation · Engineering',
    levelRange: 'Levels 81–100',
    description:
      'Bring code, electronics, and intelligence together—motors, obstacle avoidance, IoT robotics, and Level 100!',
    unlockedByDefault: false,
    treeAnchor: { x: 765, y: 210 },
    accentColor: '#fb7185',
    bgGradient: 'radial-gradient(circle at 50% 20%, rgba(251,113,133,0.16), rgba(16,68,45,0.5) 45%, #05160e 90%)',
    badgeName: 'TREE Master',
    fruitName: 'Golden Gear Fruit',
  },
]

export const ALL_LEVELS: GameLevel[] = [
  ...ROOTS_LEVELS,
  ...CIRCUIT_GROVE_LEVELS,
  ...CODE_BRANCH_LEVELS,
  ...AI_GROVE_LEVELS,
  ...ROBOTICS_REALM_LEVELS,
]

export function getLevelsByRegion(regionId: RegionId): GameLevel[] {
  return ALL_LEVELS.filter((l) => l.regionId === regionId)
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'root-awakener', title: 'Root Awakener', description: 'Begin your 100-level journey in TREE.', xpBonus: 25 },
  { id: 'roots-guardian', title: 'Roots Guardian', description: 'Complete Levels 1–20 in Roots of Knowledge.', xpBonus: 100 },
  { id: 'first-spark', title: 'First Spark', description: 'Enter Circuit Grove and ignite Level 21.', xpBonus: 40 },
  { id: 'breadboard-builder', title: 'Breadboard Architect', description: 'Wire a working LED circuit on the Virtual Breadboard.', xpBonus: 60 },
  { id: 'master-of-sparks', title: 'Master of Sparks', description: 'Complete Levels 21–40 in Circuit Grove.', xpBonus: 150 },
  { id: 'code-guardian', title: 'Code Guardian', description: 'Complete Levels 41–60 in Code Branch.', xpBonus: 150 },
  { id: 'ai-guardian', title: 'AI Guardian', description: 'Complete Levels 61–80 in AI Grove.', xpBonus: 150 },
  { id: 'tree-master', title: 'TREE Master', description: 'Complete all 100 levels and unlock Creator Mode!', xpBonus: 300 },
]

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'dq-complete-1',
    title: 'Light a Forest Path',
    description: 'Complete 1 adventure level today',
    target: 1,
    xpReward: 40,
    seedReward: 2,
  },
  {
    id: 'dq-breadboard',
    title: 'Tinker in the Labs',
    description: 'Run an experiment in Breadboard, Code, AI, or Robotics Lab',
    target: 1,
    xpReward: 35,
    seedReward: 2,
  },
]
