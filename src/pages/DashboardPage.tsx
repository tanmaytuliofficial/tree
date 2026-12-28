import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, Flame, GitBranch, Trophy } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { BuddyNote } from '@/components/ui/BuddyNote'

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p style={{ color: 'var(--muted)' }} className="text-sm mt-1">
            Track 1: Web Foundations — learn, pass checks, and ship a deployed project.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="neutral">Rank: Seed</Badge>
          <Badge tone="accent">0 XP</Badge>
        </div>
      </div>

      {/* Continue Card */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge tone="accent">Up next</Badge>
              <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
                Lesson 1 of 12
              </span>
            </div>
            <h2 className="text-lg font-semibold">Semantic HTML & Document Structure</h2>
            <p style={{ color: 'var(--muted)' }} className="text-sm max-w-xl">
              Build a clean, accessible page skeleton using headings, landmarks, and links, then verify it with automated DOM checks.
            </p>
          </div>
          <Link to="/lesson" className="shrink-0">
            <Button>
              Continue Lesson <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Card>

      {/* Grid: Track Progress + Next Hackathon Sprint + Daily Quest */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current Track Progress */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <GitBranch className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                Web Foundations
              </span>
              <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
                0 / 14
              </span>
            </div>
            <ProgressBar value={0} max={14} />
            <p style={{ color: 'var(--muted)' }} className="text-xs">
              12 lessons and 2 projects. Outcome: a deployed personal portfolio you can demo.
            </p>
          </div>
          <Link to="/track">
            <Button variant="secondary" size="sm" className="w-full">
              Open Skill Tree
            </Button>
          </Link>
        </Card>

        {/* Next Hackathon Sprint */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Trophy className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                Hackathon Arena
              </span>
              <Badge tone="neutral">Solo Sprint</Badge>
            </div>
            <p style={{ color: 'var(--muted)' }} className="text-xs">
              Pick a real problem, scope 3 must-have features, and ship with a 6h, 24h, or 48h build checklist.
            </p>
            <div style={{ color: 'var(--muted)' }} className="flex items-center gap-1.5 text-xs font-mono pt-1">
              <Clock className="w-3.5 h-3.5" /> 6h / 24h / 48h modes
            </div>
          </div>
          <Link to="/arena">
            <Button variant="secondary" size="sm" className="w-full">
              Enter Arena
            </Button>
          </Link>
        </Card>

        {/* Daily Quest */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Flame className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                Daily Quest
              </span>
              <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
                0 / 1
              </span>
            </div>
            <div className="flex items-start gap-2 pt-1">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--muted)' }} />
              <p style={{ color: 'var(--muted)' }} className="text-xs">
                Pass one lesson check today. Streak freezes available: 1.
              </p>
            </div>
          </div>
          <BuddyNote
            label="Buddy"
            message="Start with Lesson 1 when you have 10 minutes. Small daily steps compound fast."
          />
        </Card>
      </div>
    </div>
  )
}
