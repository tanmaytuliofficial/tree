import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Award, Check, Copy, ExternalLink, GitBranch } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { REAL_BADGES, useProgress } from '@/store/progressStore'
import { WEB_FOUNDATIONS_NODES } from '@/data/treeData'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { BuddyNote } from '@/components/ui/BuddyNote'

export function ProfilePage() {
  const navigate = useNavigate()
  const { displayName } = useAuth()
  const { progress, rank } = useProgress()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const completedCount = Object.keys(progress.completedNodes).length
  const earnedSkills = WEB_FOUNDATIONS_NODES.filter((n) => progress.completedNodes[n.id]).map((n) => n.title)

  const trackProjects = [
    progress.completedNodes['wf-p1'] && {
      id: 'wf-p1',
      title: 'Event Landing Page (Track 1 · Project 1)',
      detail: `${progress.completedNodes['wf-p1']}/3 Stars`,
      liveUrl: '',
      repoUrl: '',
    },
    progress.completedNodes['wf-p2'] && {
      id: 'wf-p2',
      title: 'Live Developer Portfolio (Track 1 · Capstone)',
      detail: `${progress.completedNodes['wf-p2']}/3 Stars`,
      liveUrl: '',
      repoUrl: '',
    },
  ].filter(Boolean) as { id: string; title: string; detail: string; liveUrl: string; repoUrl: string }[]

  const copyLink = (id: string, url: string) => {
    void navigator.clipboard?.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Summary */}
      <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{displayName}</h1>
            <Badge tone="accent">{rank}</Badge>
          </div>
          <p style={{ color: 'var(--muted)' }} className="text-sm mt-1">
            {progress.xp} XP · {completedCount}/17 Track 1 nodes · {progress.streakDays}d streak
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigate('/')}>
            <GitBranch className="w-3.5 h-3.5" /> Tree World
          </Button>
          <Button size="sm" onClick={() => navigate('/arena')}>
            New Sprint
          </Button>
        </div>
      </Card>

      {/* Finished Projects with Public Share Links */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold">Finished Projects & Sprints</h2>
        {progress.submittedSprints.length === 0 && trackProjects.length === 0 ? (
          <Card>
            <BuddyNote
              label="No shipped projects yet"
              message="Complete Project 1 or submit a solo sprint in the Hackathon Arena to showcase your work here."
            />
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {progress.submittedSprints.map((sp) => (
              <Card key={sp.id} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold">{sp.problemTitle}</div>
                    <div style={{ color: 'var(--muted)' }} className="text-xs mt-0.5">
                      {sp.duration} Sprint · {sp.submittedAt}
                    </div>
                  </div>
                  <Badge tone="accent">Submitted</Badge>
                </div>
                <p style={{ color: 'var(--muted)' }} className="text-xs">
                  {sp.pitchSolution}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={sp.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={sp.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium underline"
                    style={{ color: 'var(--muted)' }}
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="ml-auto"
                    onClick={() => copyLink(sp.id, sp.liveUrl)}
                  >
                    {copiedId === sp.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedId === sp.id ? 'Copied' : 'Share Link'}
                  </Button>
                </div>
              </Card>
            ))}

            {trackProjects.map((tp) => (
              <Card key={tp.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{tp.title}</span>
                  <Badge tone="accent">{tp.detail}</Badge>
                </div>
                <p style={{ color: 'var(--muted)' }} className="text-xs">
                  Completed in Web Foundations.
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Skills Earned */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold">Skills Earned ({earnedSkills.length})</h2>
        <Card>
          {earnedSkills.length === 0 ? (
            <p style={{ color: 'var(--muted)' }} className="text-xs">
              Pass lessons on the Living Tree to unlock verified skill tags.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {earnedSkills.map((skill) => (
                <Badge key={skill} tone="accent">
                  {skill}
                </Badge>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Real Badges */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold">
          Badges ({progress.badges.length}/{REAL_BADGES.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REAL_BADGES.map((b) => {
            const unlocked = progress.badges.includes(b.id)
            return (
              <Card key={b.id} className="flex items-start gap-3">
                <Award
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: unlocked ? 'var(--accent)' : 'var(--muted)' }}
                />
                <div>
                  <div className="text-sm font-medium">{b.title}</div>
                  <p style={{ color: 'var(--muted)' }} className="text-xs mt-0.5">
                    {b.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
