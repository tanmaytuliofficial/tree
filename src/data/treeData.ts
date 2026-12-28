export type TreeNodeKind = 'lesson' | 'boss' | 'project'
export type TreeNodeState = 'locked' | 'current' | 'done' | 'mastered'

export interface TreeNodeDef {
  id: string
  code: string
  title: string
  module: 'html' | 'css' | 'js' | 'ship'
  kind: TreeNodeKind
  /** Percentage X (18..82) and Y in px (from top of 2000px vertical tree) */
  xPct: number
  yPx: number
}

export const WEB_FOUNDATIONS_NODES: TreeNodeDef[] = [
  // Crown (Ship: Lessons 11-12 + Project 2 Capstone) — Top of tree
  { id: 'wf-p2', code: 'P2', title: 'Project 2: Live Portfolio', module: 'ship', kind: 'project', xPct: 50, yPx: 140 },
  { id: 'wf-12', code: '12', title: 'Deploy on Cloudflare Pages', module: 'ship', kind: 'lesson', xPct: 42, yPx: 255 },
  { id: 'wf-11', code: '11', title: 'Git Commits & GitHub', module: 'ship', kind: 'lesson', xPct: 58, yPx: 365 },

  // High Boughs (JavaScript: Lessons 8-10 + Boss 3)
  { id: 'wf-b3', code: 'B3', title: 'Boss: Interactive Quiz App', module: 'js', kind: 'boss', xPct: 45, yPx: 490 },
  { id: 'wf-10', code: '10', title: 'Fetch API & JSON Data', module: 'js', kind: 'lesson', xPct: 60, yPx: 600 },
  { id: 'wf-09', code: '09', title: 'Forms & LocalStorage', module: 'js', kind: 'lesson', xPct: 42, yPx: 710 },
  { id: 'wf-08', code: '08', title: 'DOM & Click Events', module: 'js', kind: 'lesson', xPct: 57, yPx: 820 },

  // Mid-Trunk (CSS + Project 1: Lessons 5-7 + Boss 2 + P1)
  { id: 'wf-b2', code: 'B2', title: 'Boss: Mobile-First Card Grid', module: 'css', kind: 'boss', xPct: 44, yPx: 945 },
  { id: 'wf-p1', code: 'P1', title: 'Project 1: Event Landing Page', module: 'css', kind: 'project', xPct: 60, yPx: 1055 },
  { id: 'wf-07', code: '07', title: 'JS Variables & Functions', module: 'css', kind: 'lesson', xPct: 43, yPx: 1165 },
  { id: 'wf-06', code: '06', title: 'Responsive Grids (360px)', module: 'css', kind: 'lesson', xPct: 58, yPx: 1275 },
  { id: 'wf-05', code: '05', title: 'Flexbox Layout', module: 'css', kind: 'lesson', xPct: 42, yPx: 1385 },

  // Roots & Base Trunk (HTML: Lessons 1-4 + Boss 1) — Bottom of tree (Start!)
  { id: 'wf-b1', code: 'B1', title: 'Boss: Accessible Bio Page', module: 'html', kind: 'boss', xPct: 57, yPx: 1510 },
  { id: 'wf-04', code: '04', title: 'CSS Box Model & Type', module: 'html', kind: 'lesson', xPct: 43, yPx: 1620 },
  { id: 'wf-03', code: '03', title: 'Forms & Inputs', module: 'html', kind: 'lesson', xPct: 58, yPx: 1730 },
  { id: 'wf-02', code: '02', title: 'Links, Lists & Images', module: 'html', kind: 'lesson', xPct: 43, yPx: 1840 },
  { id: 'wf-01', code: '01', title: 'Semantic HTML Structure', module: 'html', kind: 'lesson', xPct: 54, yPx: 1955 },
]

export const LOCKED_BRANCHES = [
  { id: 'supabase', title: 'Full-stack with Supabase', side: 'left' as const, yPx: 1330 },
  { id: 'ai-apps', title: 'AI Apps', side: 'right' as const, yPx: 1010 },
  { id: 'python', title: 'Python & Data', side: 'left' as const, yPx: 660 },
  { id: 'hardware', title: 'Hardware & IoT', side: 'right' as const, yPx: 320 },
]
