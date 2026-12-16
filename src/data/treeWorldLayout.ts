import type { RegionId } from '@/types/game'

/**
 * World coordinate system: 2400 x 1800
 * - Trunk center: x = 1200
 * - Roots of Knowledge (1-20): y = 1320..1680, x = 520..1880
 * - Circuit Grove (21-40): Left Bough, x = 260..1040, y = 840..1240
 * - Code Branch (41-60): Right Bough, x = 1360..2140, y = 800..1220
 * - AI Grove (61-80): Upper-Left Canopy, x = 400..1080, y = 340..720
 * - Robotics Realm (81-100): Upper-Right & Crown, x = 1200..2020, y = 170..680
 */

function interpolatePath(
  anchors: { x: number; y: number }[],
  count: number
): { x: number; y: number }[] {
  const result: { x: number; y: number }[] = []
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1)
    const scaled = t * (anchors.length - 1)
    const idx = Math.min(anchors.length - 2, Math.floor(scaled))
    const localT = scaled - idx
    const a = anchors[idx]
    const b = anchors[idx + 1]
    result.push({
      x: Math.round(a.x + (b.x - a.x) * localT),
      y: Math.round(a.y + (b.y - a.y) * localT),
    })
  }
  return result
}

const ROOTS_PATH = interpolatePath(
  [
    { x: 540, y: 1620 },
    { x: 760, y: 1510 },
    { x: 960, y: 1610 },
    { x: 1180, y: 1470 },
    { x: 1420, y: 1600 },
    { x: 1660, y: 1500 },
    { x: 1840, y: 1610 },
    { x: 1200, y: 1340 },
  ],
  20
)

const CIRCUIT_PATH = interpolatePath(
  [
    { x: 1060, y: 1180 },
    { x: 860, y: 1140 },
    { x: 640, y: 1200 },
    { x: 420, y: 1110 },
    { x: 290, y: 970 },
    { x: 480, y: 890 },
    { x: 740, y: 940 },
    { x: 960, y: 850 },
  ],
  20
)

const CODE_PATH = interpolatePath(
  [
    { x: 1340, y: 1150 },
    { x: 1560, y: 1100 },
    { x: 1800, y: 1180 },
    { x: 2040, y: 1060 },
    { x: 2110, y: 900 },
    { x: 1880, y: 830 },
    { x: 1640, y: 910 },
    { x: 1420, y: 820 },
  ],
  20
)

const AI_PATH = interpolatePath(
  [
    { x: 1040, y: 710 },
    { x: 840, y: 660 },
    { x: 600, y: 700 },
    { x: 420, y: 580 },
    { x: 470, y: 420 },
    { x: 700, y: 370 },
    { x: 940, y: 440 },
    { x: 1090, y: 330 },
  ],
  20
)

const ROBOTICS_PATH = interpolatePath(
  [
    { x: 1360, y: 690 },
    { x: 1580, y: 640 },
    { x: 1840, y: 670 },
    { x: 1990, y: 520 },
    { x: 1870, y: 370 },
    { x: 1610, y: 340 },
    { x: 1390, y: 270 },
    { x: 1200, y: 185 }, // Level 100 Crown!
  ],
  20
)

export const WORLD_LEVEL_COORDS: Record<number, { x: number; y: number }> = {}

ROOTS_PATH.forEach((p, i) => (WORLD_LEVEL_COORDS[1 + i] = p))
CIRCUIT_PATH.forEach((p, i) => (WORLD_LEVEL_COORDS[21 + i] = p))
CODE_PATH.forEach((p, i) => (WORLD_LEVEL_COORDS[41 + i] = p))
AI_PATH.forEach((p, i) => (WORLD_LEVEL_COORDS[61 + i] = p))
ROBOTICS_PATH.forEach((p, i) => (WORLD_LEVEL_COORDS[81 + i] = p))

export const GROVE_CAMERA_TARGETS: Record<RegionId, { x: number; y: number; zoom: number; label: string }> = {
  roots: { x: 1200, y: 1510, zoom: 0.78, label: 'Roots' },
  'circuit-grove': { x: 640, y: 1030, zoom: 0.85, label: 'Circuit' },
  'code-branch': { x: 1750, y: 1000, zoom: 0.85, label: 'Code' },
  'ai-grove': { x: 740, y: 520, zoom: 0.85, label: 'AI Grove' },
  'robotics-realm': { x: 1620, y: 430, zoom: 0.82, label: 'Robotics' },
}
