import type { LessonContent } from '@/types/lesson'
import { PART1_LESSONS } from './part1Html'
import { PART2_LESSONS } from './part2Css'
import { PART3_LESSONS } from './part3JsShip'

export const ALL_TRACK1_LESSONS: LessonContent[] = [
  ...PART1_LESSONS,
  ...PART2_LESSONS,
  ...PART3_LESSONS,
]

export function getLessonById(id: string | undefined): LessonContent {
  if (!id) return ALL_TRACK1_LESSONS[0]
  return ALL_TRACK1_LESSONS.find((l) => l.id === id) ?? ALL_TRACK1_LESSONS[0]
}
