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

function toWhatsAppHinglish(text: string): string {
  return text
    .replace(/\bWelcome to\b/gi, 'Swagat hai')
    .replace(/\bBefore we\b/gi, 'Isse pehle ki hum')
    .replace(/\bLet’s\b|\bLet's\b/gi, 'Chalo')
    .replace(/\bYes!\b/g, 'Haan bilkul!')
    .replace(/\bSpot on!\b/g, 'Ekdum sahi pakda bro!')
    .replace(/\bExactly!\b/g, 'Bilkul sahi!')
    .replace(/\bAwesome!\b/g, 'Kya baat hai!')
    .replace(/\bCareful!\b/g, 'Sambhal ke!')
    .replace(/\bNot quite!\b/g, 'Arre thoda miss ho gaya!')
    .replace(/\bYou’re\b|\bYou're\b/gi, 'Tu')
    .replace(/\bNext:\b/g, 'Ab aage:')
    .replace(/\bComplete!\b/g, 'Complete ho gaya bro!')
    .replace(/\bVICTORY!!\b/g, 'JEET GAYE BRO!!')
    .replace(/\bCongratulations\b/gi, 'Mubarak ho')
    .replace(/\bWhat happens\b/gi, 'Kya hota hai')
    .replace(/\bWhy\b/g, 'Kyun')
}

function hinglishActivity(act: LevelActivity): LevelActivity {
  if (
    act.type === 'multiple_choice' ||
    act.type === 'predict_output' ||
    act.type === 'find_mistake'
  ) {
    return {
      ...act,
      options: act.options.map((o) => ({
        ...o,
        buddyFeedback: toWhatsAppHinglish(o.buddyFeedback),
      })),
    }
  }
  if (act.type === 'match_component') {
    return { ...act, buddySuccess: toWhatsAppHinglish(act.buddySuccess) }
  }
  if (act.type === 'arrange_sequence' || act.type === 'drag_drop') {
    return {
      ...act,
      buddySuccess: toWhatsAppHinglish(act.buddySuccess),
      buddyHint: toWhatsAppHinglish(act.buddyHint),
    }
  }
  if ('buddySuccess' in act) {
    return { ...act, buddySuccess: toWhatsAppHinglish(act.buddySuccess) }
  }
  return act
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
        { mood: 'happy', speaker: 'Buddy', text: `Arre bro! ${toWhatsAppHinglish(bp.story)}` },
        { mood: 'teaching', speaker: 'Buddy', text: `Samajh le simple mein: ${toWhatsAppHinglish(bp.explain)}` },
      ],
      demo: bp.demo,
      activity: hinglishActivity(bp.activity),
      challenge: hinglishActivity(bp.challenge),
      celebrationText: `Mast kaam kiya yaar! ${toWhatsAppHinglish(bp.celebration)}`,
      nextTeaser: toWhatsAppHinglish(bp.nextTeaser),
    }
  })
}
