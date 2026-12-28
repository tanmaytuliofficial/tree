import { Link } from 'react-router-dom'
import { Check, Lock, Play, Star, Shield, Rocket } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'

type NodeState = 'mastered' | 'done' | 'current' | 'locked'

interface SkillNode {
  id: string
  number: string
  title: string
  kind: 'lesson' | 'project' | 'boss'
  state: NodeState
  stars?: number
}

const WEB_FOUNDATIONS_NODES: SkillNode[] = [
  { id: 'wf-1', number: '01', title: 'Semantic HTML & Document Structure', kind: 'lesson', state: 'current' },
  { id: 'wf-2', number: '02', title: 'Links, Lists & Accessible Forms', kind: 'lesson', state: 'locked' },
  { id: 'wf-3', number: '03', title: 'CSS Box Model & Typography', kind: 'lesson', state: 'locked' },
  { id: 'wf-4', number: '04', title: 'Flexbox Layout Fundamentals', kind: 'lesson', state: 'locked' },
  { id: 'wf-5', number: '05', title: 'Responsive Grids for Mobile (360px)', kind: 'lesson', state: 'locked' },
  { id: 'wf-p1', number: 'P1', title: 'Project 1: Club Event Landing Page', kind: 'project', state: 'locked' },
  { id: 'wf-6', number: '06', title: 'JavaScript Variables & Functions', kind: 'lesson', state: 'locked' },
  { id: 'wf-7', number: '07', title: 'Conditionals, Loops & Arrays', kind: 'lesson', state: 'locked' },
  { id: 'wf-8', number: '08', title: 'DOM Selection & Click Events', kind: 'lesson', state: 'locked' },
  { id: 'wf-9', number: '09', title: 'Forms, Validation & LocalStorage', kind: 'lesson', state: 'locked' },
  { id: 'wf-10', number: '10', title: 'Fetch API & JSON Data', kind: 'lesson', state: 'locked' },
  { id: 'wf-11', number: '11', title: 'Git Commits, Branches & GitHub', kind: 'lesson', state: 'locked' },
  { id: 'wf-12', number: '12', title: 'Deploying Live on Cloudflare Pages', kind: 'lesson', state: 'locked' },
  { id: 'wf-p2', number: 'P2', title: 'Project 2: Deployed Developer Portfolio (Boss)', kind: 'boss', state: 'locked' },
]

const UPCOMING_TRACKS = [
  { title: 'Full-stack with Supabase', desc: 'Auth, Postgres tables, and Row Level Security.' },
  { title: 'AI Apps', desc: 'Calling LLM APIs safely, prompting, and retrieval.' },
  { title: 'Python & Data', desc: 'Scripts, notebooks, and data pipelines.' },
  { title: 'Hardware & IoT', desc: 'Arduino, ESP32, sensors, and connected builds.' },
]

export function TrackPage() {
  return (
    <div className="space-y-8">
      {/* Track Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="accent">Track 1</Badge>
              <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
                12 Lessons · 2 Projects
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight mt-1">Web Foundations</h1>
          </div>
          <Link to="/lesson">
            <Button size="sm">
              Start Lesson 01
            </Button>
          </Link>
        </div>
        <ProgressBar value={0} max={14} />
      </div>

      {/* Vertical Living Skill Tree */}
      <Card>
        <div className="relative pl-6 sm:pl-8 space-y-4">
          {/* Vertical Trunk Line */}
          <div
            aria-hidden="true"
            style={{ backgroundColor: 'var(--border)' }}
            className="absolute left-[15px] sm:left-[19px] top-4 bottom-4 w-[2px]"
          />

          {WEB_FOUNDATIONS_NODES.map((node) => {
            const isCurrent = node.state === 'current'
            const isDone = node.state === 'done' || node.state === 'mastered'
            const isLocked = node.state === 'locked'

            return (
              <div key={node.id} className="relative flex items-center justify-between gap-3">
                {/* Trunk Node Marker */}
                <div
                  style={{
                    backgroundColor: isCurrent
                      ? 'var(--accent)'
                      : isDone
                        ? 'var(--surface-elevated)'
                        : 'var(--surface)',
                    border: `2px solid ${isCurrent || isDone ? 'var(--accent)' : 'var(--border)'}`,
                    color: isCurrent ? 'var(--accent-fg)' : isDone ? 'var(--accent)' : 'var(--muted)',
                  }}
                  className="absolute -left-6 sm:-left-8 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0"
                >
                  {isDone ? (
                    <Check className="w-4 h-4" />
                  ) : isCurrent ? (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  ) : node.kind === 'boss' ? (
                    <Shield className="w-3.5 h-3.5" />
                  ) : node.kind === 'project' ? (
                    <Rocket className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                </div>

                {/* Node Row */}
                <div
                  style={{
                    backgroundColor: isCurrent ? 'var(--surface-elevated)' : 'transparent',
                    border: `1px solid ${isCurrent ? 'var(--accent)' : 'var(--border)'}`,
                  }}
                  className="flex-1 min-w-0 ml-4 rounded-[8px] px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span style={{ color: 'var(--muted)' }} className="text-xs font-mono shrink-0">
                        {node.number}
                      </span>
                      <span className="text-sm font-medium break-words">{node.title}</span>
                      {node.kind !== 'lesson' && (
                        <Badge tone={node.kind === 'boss' ? 'warning' : 'neutral'} className="shrink-0">
                          {node.kind === 'boss' ? 'Capstone' : 'Project'}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {isDone && (
                      <div className="flex items-center gap-0.5" aria-label={`${node.stars ?? 1} stars`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5"
                            style={{
                              color: s <= (node.stars ?? 1) ? 'var(--accent)' : 'var(--border)',
                              fill: s <= (node.stars ?? 1) ? 'var(--accent)' : 'transparent',
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {isCurrent ? (
                      <Link to="/lesson">
                        <Button size="sm">Open</Button>
                      </Link>
                    ) : isLocked ? (
                      <span style={{ color: 'var(--muted)' }} className="text-xs">
                        Locked
                      </span>
                    ) : (
                      <Link to="/lesson">
                        <Button variant="secondary" size="sm">
                          Review
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Upcoming Tracks */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold">Upcoming Tracks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {UPCOMING_TRACKS.map((t) => (
            <Card key={t.title} className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{t.title}</div>
                <p style={{ color: 'var(--muted)' }} className="text-xs mt-1">
                  {t.desc}
                </p>
              </div>
              <Badge tone="neutral">Coming soon</Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
