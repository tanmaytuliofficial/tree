export interface WorldAssetSpec {
  key: string
  path: string
  size: string
  format: string
  purpose: string
}

/**
 * Painted 2D game art assets expected under public/world/.
 * Until these WebP / sprite sheet files are provided, Phaser renders clearly marked placeholders.
 */
export const REQUIRED_WORLD_ASSETS: WorldAssetSpec[] = [
  {
    key: 'bg-forest-far',
    path: '/world/bg-forest-far.webp',
    size: '1280x2200',
    format: 'WebP',
    purpose: 'Distant parallax forest backdrop across 4 vertical zones',
  },
  {
    key: 'tree-trunk',
    path: '/world/tree-trunk.webp',
    size: '900x2200',
    format: 'WebP (transparent)',
    purpose: 'Painted ancient Living Tree trunk, roots, and main boughs',
  },
  {
    key: 'canopy-leaves',
    path: '/world/canopy-leaves.webp',
    size: '1280x900',
    format: 'WebP (transparent)',
    purpose: 'Foreground swaying foliage & canopy crown layer',
  },
  {
    key: 'locked-branch',
    path: '/world/locked-branch.webp',
    size: '360x160',
    format: 'WebP (transparent)',
    purpose: 'Locked branch stub for upcoming tracks',
  },
  {
    key: 'arena-landmark',
    path: '/world/arena-landmark.webp',
    size: '280x180',
    format: 'WebP (transparent)',
    purpose: 'Tappable Hackathon Arena platform on the tree',
  },
  {
    key: 'buddy-sheet',
    path: '/world/buddy-sheet.webp',
    size: '768x128 (6 frames @ 128x128)',
    format: 'WebP sprite sheet (transparent)',
    purpose: 'Buddy animations: idle, walking, teaching, thinking, confused, celebrating',
  },
  {
    key: 'node-sheet',
    path: '/world/node-sheet.webp',
    size: '384x96 (4 frames @ 96x96)',
    format: 'WebP sprite sheet (transparent)',
    purpose: 'Level node medallions: locked, current, done, mastered',
  },
]
