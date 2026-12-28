export interface ProblemStatement {
  id: string
  title: string
  domain: string
  summary: string
  targetUser: string
}

export interface StarterTemplate {
  id: string
  name: string
  stack: string
  code: string
}

export const ARENA_PROBLEMS: ProblemStatement[] = [
  {
    id: 'prob-lost-found',
    title: 'Campus Lost & Found Board',
    domain: 'Campus Utility',
    summary: 'Students lose ID cards, chargers, and bottles daily with no central place to check.',
    targetUser: 'College students on campus',
  },
  {
    id: 'prob-study-match',
    title: 'Exam Study-Group Matcher',
    domain: 'Education',
    summary: 'Beginners preparing for exams struggle to find 2–3 peers studying the same topic.',
    targetUser: 'First-year college students',
  },
  {
    id: 'prob-lab-booking',
    title: 'Hardware Lab Equipment Log',
    domain: 'Makerspace',
    summary: 'Shared Arduinos, sensors, and multimeters go missing without a quick checkout log.',
    targetUser: 'Hardware club members',
  },
  {
    id: 'prob-event-checkin',
    title: 'Club Workshop Check-In Pass',
    domain: 'Events',
    summary: 'Organizers spend 20 minutes taking attendance manually at the door.',
    targetUser: 'Student club leads',
  },
  {
    id: 'prob-mess-poll',
    title: 'Hostel Menu & Feedback Tracker',
    domain: 'Daily Life',
    summary: 'Students want a transparent way to see today’s menu and vote on meal quality.',
    targetUser: 'Hostel residents',
  },
  {
    id: 'prob-local-blood',
    title: 'Verified Campus Blood & Donor Directory',
    domain: 'Community',
    summary: 'Urgent blood requests rely on chaotic forwarded messages instead of a searchable list.',
    targetUser: 'Campus volunteers',
  },
]

export const SPRINT_CHECKLISTS: Record<'6h' | '24h' | '48h', string[]> = {
  '6h': [
    'Hour 1: Lock 1 user, 1 problem, and 3 must-have features',
    'Hour 2–4: Build the core working screen with starter template',
    'Hour 5: Deploy live URL + push clean README to GitHub',
    'Hour 6: Write 60-second demo script & submit',
  ],
  '24h': [
    'Hours 1–3: Scope problem, wireframe mobile (360px) & desktop',
    'Hours 4–14: Build core UI, state/persistence, and edge cases',
    'Hours 15–20: Test on phone, fix bugs, and deploy live',
    'Hours 21–24: Record/rehearse demo pitch & self-review rubric',
  ],
  '48h': [
    'Hours 1–6: User research, problem scope, and data model',
    'Hours 7–28: Full MVP build + auth/persistence + mobile polish',
    'Hours 29–40: End-to-end testing, accessibility & performance pass',
    'Hours 41–48: Deploy, polish pitch deck & submit rubric review',
  ],
}

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'tpl-html',
    name: 'Single-File HTML / CSS / JS',
    stack: 'Zero build · Instant deploy',
    code: `<!doctype html>\n<html lang="en">\n  <body>\n    <header><h1>My Sprint App</h1></header>\n    <main><p>Core feature goes here.</p></main>\n  </body>\n</html>`,
  },
  {
    id: 'tpl-vite-react',
    name: 'Vite + React + TypeScript',
    stack: 'Fast SPA · Cloudflare Pages',
    code: `npm create vite@latest my-sprint -- --template react-ts\ncd my-sprint && npm install && npm run dev`,
  },
  {
    id: 'tpl-supabase',
    name: 'React + Supabase Auth & RLS',
    stack: 'Full-stack · Postgres',
    code: `import { createClient } from '@supabase/supabase-js'\nexport const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)`,
  },
]

export const RUBRIC_CRITERIA = [
  { key: 'problem', label: 'Problem Clarity', desc: 'Is the target user and pain point crystal clear?' },
  { key: 'execution', label: 'Working Execution', desc: 'Do the 3 core features actually work end-to-end?' },
  { key: 'design', label: 'Design & Mobile (360px)', desc: 'Is it clean, readable, and usable on a phone?' },
  { key: 'demo', label: 'Demo & Pitch', desc: 'Can you explain and demo it in under 90 seconds?' },
] as const
