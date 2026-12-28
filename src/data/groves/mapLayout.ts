import type { GameLevel, LevelActivity, LevelNodeType, RegionId } from '@/types/game'

/**
 * 20-node serpentine winding path across a 1000x620 Grove Map (4 rows of 5 nodes = 4 chapters)
 */
export const GROVE_POSITIONS_20: { x: number; y: number }[] = [
  { x: 115, y: 515 },
  { x: 295, y: 530 },
  { x: 485, y: 505 },
  { x: 675, y: 525 },
  { x: 865, y: 495 },
  { x: 855, y: 375 },
  { x: 670, y: 395 },
  { x: 485, y: 370 },
  { x: 295, y: 395 },
  { x: 120, y: 370 },
  { x: 130, y: 245 },
  { x: 310, y: 265 },
  { x: 495, y: 240 },
  { x: 685, y: 260 },
  { x: 865, y: 235 },
  { x: 845, y: 115 },
  { x: 665, y: 130 },
  { x: 485, y: 110 },
  { x: 300, y: 130 },
  { x: 130, y: 105 },
]

export interface LevelBlueprint {
  number: number
  chapterId: string
  chapterTitle: string
  title: string
  subtitle: string
  nodeType: LevelNodeType
  learningObjective: string
  story: string
  explain: string
  demo?: GameLevel['demo']
  activity: LevelActivity
  challenge: LevelActivity
  celebration: string
  nextTeaser: string
  fruitReward?: string
  badgeReward?: string
}

export function buildGroveLevels(
  regionId: RegionId,
  blueprints: LevelBlueprint[]
): GameLevel[] {
  return blueprints.map((bp, idx) => {
    const isBoss = bp.nodeType === 'boss'
    const isCheckpoint = bp.nodeType === 'checkpoint' || bp.nodeType === 'quiz'
    return {
      id: `lvl-${bp.number}`,
      regionId,
      chapterId: bp.chapterId,
      chapterTitle: bp.chapterTitle,
      number: bp.number,
      title: bp.title,
      subtitle: bp.subtitle,
      nodeType: bp.nodeType,
      learningObjective: bp.learningObjective,
      xpReward: isBoss ? 150 : isCheckpoint ? 90 : 60,
      seedReward: isBoss ? 5 : 2,
      fruitReward: bp.fruitReward,
      badgeReward: bp.badgeReward,
      mapPos: GROVE_POSITIONS_20[idx % 20],
      storyIntro: [
        { mood: 'happy', speaker: 'Buddy', text: bp.story },
        { mood: 'teaching', speaker: 'Buddy', text: bp.explain },
      ],
      demo: bp.demo,
      activity: bp.activity,
      challenge: bp.challenge,
      celebrationText: bp.celebration,
      nextTeaser: bp.nextTeaser,
    }
  })
}
