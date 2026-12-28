import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Rocket } from 'lucide-react'
import {
  ARENA_PROBLEMS,
  RUBRIC_CRITERIA,
  SPRINT_CHECKLISTS,
  STARTER_TEMPLATES,
} from '@/data/arenaData'
import { useProgress } from '@/store/progressStore'
import { sfx } from '@/audio/sfx'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const STEPS = [
  '1. Problem',
  '2. Scope',
  '3. Plan',
  '4. Starter',
  '5. Pitch',
  '6. Submit',
]

export function ArenaPage() {
  const navigate = useNavigate()
  const { submitSprint } = useProgress()

  const [step, setStep] = useState(0)
  const [problemId, setProblemId] = useState(ARENA_PROBLEMS[0].id)
  const [targetUser, setTargetUser] = useState(ARENA_PROBLEMS[0].targetUser)
  const [coreProblem, setCoreProblem] = useState(ARENA_PROBLEMS[0].summary)
  const [mustHaves, setMustHaves] = useState<[string, string, string]>([
    'Submit new entry form',
    'Searchable list view',
    'Mobile-friendly 360px layout',
  ])
  const [duration, setDuration] = useState<'6h' | '24h' | '48h'>('24h')
  const [checkedPlan, setCheckedPlan] = useState<Record<number, boolean>>({})
  const [copiedTpl, setCopiedTpl] = useState<string | null>(null)

  const [pitchProblem, setPitchProblem] = useState('')
  const [pitchSolution, setPitchSolution] = useState('')
  const [demoScript, setDemoScript] = useState('')
  const [whatsNext, setWhatsNext] = useState('')

  const [repoUrl, setRepoUrl] = useState('')
  const [liveUrl, setLiveUrl] = useState('')
  const [rubric, setRubric] = useState<Record<string, number>>({
    problem: 4,
    execution: 4,
    design: 4,
    demo: 4,
  })
  const [error, setError] = useState<string | null>(null)

  const selectedProblem = ARENA_PROBLEMS.find((p) => p.id === problemId) ?? ARENA_PROBLEMS[0]

  const handleSelectProblem = (id: string) => {
    const p = ARENA_PROBLEMS.find((item) => item.id === id)
    setProblemId(id)
    if (p) {
      setTargetUser(p.targetUser)
      setCoreProblem(p.summary)
    }
  }

  const handleCopy = (id: string, code: string) => {
    void navigator.clipboard?.writeText(code)
    setCopiedTpl(id)
    setTimeout(() => setCopiedTpl(null), 1500)
  }

  const normalizeUrl = (raw: string): string | null => {
    const trimmed = raw.trim()
    if (!trimmed) return null
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    try {
      const parsed = new URL(withProtocol)
      if (!parsed.hostname.includes('.')) return null
      return parsed.toString()
    } catch {
      return null
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const normalizedRepo = normalizeUrl(repoUrl)
    const normalizedLive = normalizeUrl(liveUrl)
    if (!normalizedRepo || !normalizedLive) {
      sfx.fail()
      setError('Please enter valid GitHub repository and live deployed URLs (e.g. https://github.com/...).')
      return
    }
    sfx.complete()
    submitSprint({
      problemTitle: selectedProblem.title,
      duration,
      targetUser,
      mustHaves,
      pitchProblem: pitchProblem || coreProblem,
      pitchSolution: pitchSolution || mustHaves.join(', '),
      repoUrl: normalizedRepo,
      liveUrl: normalizedLive,
      rubricScores: rubric,
    })
    navigate('/profile')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="accent">Solo Practice Sprint</Badge>
            <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
              6h · 24h · 48h
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight mt-1">Hackathon Arena</h1>
        </div>
      </div>

      {/* Stepper */}
      <div
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
        className="flex items-center gap-1 rounded-[8px] p-1 overflow-x-auto"
      >
        {STEPS.map((label, idx) => {
          const active = idx === step
          return (
            <button
              key={label}
              onClick={() => setStep(idx)}
              style={{
                backgroundColor: active ? 'var(--surface-elevated)' : 'transparent',
                color: active ? 'var(--text)' : 'var(--muted)',
                border: active ? '1px solid var(--border)' : '1px solid transparent',
              }}
              className="rounded-[6px] px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Step 1: Pick a Problem Statement (6 realistic ones) */}
      {step === 0 && (
        <div className="space-y-4">
          <h2 className="text-base font-semibold">Pick 1 of 6 Realistic Problem Statements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ARENA_PROBLEMS.map((p) => {
              const selected = p.id === problemId
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectProblem(p.id)}
                  style={{
                    backgroundColor: selected ? 'var(--surface-elevated)' : 'var(--surface)',
                    border: `1px solid ${selected ? 'var(--accent)' : 'var(--border)'}`,
                  }}
                  className="text-left rounded-[10px] p-4 space-y-1.5 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{p.title}</span>
                    <Badge tone={selected ? 'accent' : 'neutral'}>{p.domain}</Badge>
                  </div>
                  <p style={{ color: 'var(--muted)' }} className="text-xs">
                    {p.summary}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Step 2: Scope It */}
      {step === 1 && (
        <Card className="space-y-4">
          <h2 className="text-base font-semibold">Scope: One User, One Problem, 3 Must-Have Features</h2>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Target User
            </span>
            <input
              type="text"
              value={targetUser}
              onChange={(e) => setTargetUser(e.target.value)}
              style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
              className="w-full rounded-[8px] px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Core Problem
            </span>
            <textarea
              rows={2}
              value={coreProblem}
              onChange={(e) => setCoreProblem(e.target.value)}
              style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
              className="w-full rounded-[8px] px-3 py-2 text-sm"
            />
          </label>
          <div className="space-y-2">
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              3 Must-Have Features
            </span>
            {mustHaves.map((feat, idx) => (
              <input
                key={idx}
                type="text"
                value={feat}
                onChange={(e) => {
                  const next: [string, string, string] = [...mustHaves] as [string, string, string]
                  next[idx] = e.target.value
                  setMustHaves(next)
                }}
                style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                className="w-full rounded-[8px] px-3 py-2 text-sm"
              />
            ))}
          </div>
        </Card>
      )}

      {/* Step 3: Timed Build Plan */}
      {step === 2 && (
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Timed Build Plan</h2>
            <div className="flex items-center gap-1.5">
              {(['6h', '24h', '48h'] as const).map((d) => (
                <Button
                  key={d}
                  size="sm"
                  variant={duration === d ? 'primary' : 'secondary'}
                  onClick={() => setDuration(d)}
                >
                  {d}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {SPRINT_CHECKLISTS[duration].map((item, idx) => {
              const checked = Boolean(checkedPlan[idx])
              return (
                <button
                  key={idx}
                  onClick={() => setCheckedPlan((p) => ({ ...p, [idx]: !p[idx] }))}
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: `1px solid ${checked ? 'var(--accent)' : 'var(--border)'}`,
                  }}
                  className="w-full flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-left text-sm cursor-pointer"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: checked ? 'var(--accent)' : 'var(--muted)' }}
                  />
                  <span>{item}</span>
                </button>
              )
            })}
          </div>
        </Card>
      )}

      {/* Step 4: Starter Templates */}
      {step === 3 && (
        <div className="space-y-3">
          <h2 className="text-base font-semibold">Starter Templates</h2>
          {STARTER_TEMPLATES.map((tpl) => (
            <Card key={tpl.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold">{tpl.name}</div>
                  <div style={{ color: 'var(--muted)' }} className="text-xs">
                    {tpl.stack}
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopy(tpl.id, tpl.code)}
                >
                  {copiedTpl === tpl.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedTpl === tpl.id ? 'Copied' : 'Copy'}
                </Button>
              </div>
              <pre
                style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)' }}
                className="rounded-[8px] p-3 text-xs font-mono overflow-x-auto"
              >
                <code>{tpl.code}</code>
              </pre>
            </Card>
          ))}
        </div>
      )}

      {/* Step 5: Demo & Pitch Builder */}
      {step === 4 && (
        <Card className="space-y-4">
          <h2 className="text-base font-semibold">Demo & Pitch Builder</h2>
          {[
            { label: 'Problem (1–2 sentences)', val: pitchProblem, set: setPitchProblem, ph: 'Students lose items on campus...' },
            { label: 'Solution', val: pitchSolution, set: setPitchSolution, ph: 'A fast mobile board where finders post in 10s...' },
            { label: '60-Second Demo Script', val: demoScript, set: setDemoScript, ph: '1. Open app -> 2. Post item -> 3. Search & claim...' },
            { label: 'What Comes Next', val: whatsNext, set: setWhatsNext, ph: 'Add campus SSO and push alerts...' },
          ].map((f) => (
            <label key={f.label} className="block space-y-1">
              <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                {f.label}
              </span>
              <textarea
                rows={2}
                value={f.val}
                placeholder={f.ph}
                onChange={(e) => f.set(e.target.value)}
                style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                className="w-full rounded-[8px] px-3 py-2 text-sm"
              />
            </label>
          ))}
        </Card>
      )}

      {/* Step 6: Submission & Judging Rubric */}
      {step === 5 && (
        <form onSubmit={handleSubmit}>
          <Card className="space-y-5">
            <h2 className="text-base font-semibold">Submit Sprint & Self-Review Rubric</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                  GitHub Repo Link
                </span>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/you/project"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                  className="w-full rounded-[8px] px-3 py-2 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                  Live Deployed Link
                </span>
                <input
                  type="url"
                  required
                  placeholder="https://your-project.pages.dev"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                  className="w-full rounded-[8px] px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                Judging Rubric Self-Review (1–5)
              </div>
              {RUBRIC_CRITERIA.map((c) => (
                <div
                  key={c.key}
                  style={{ backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border)' }}
                  className="rounded-[8px] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-medium">{c.label}</div>
                    <div style={{ color: 'var(--muted)' }} className="text-xs">
                      {c.desc}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        type="button"
                        onClick={() => setRubric((r) => ({ ...r, [c.key]: score }))}
                        style={{
                          backgroundColor: rubric[c.key] === score ? 'var(--accent)' : 'var(--bg)',
                          color: rubric[c.key] === score ? 'var(--accent-fg)' : 'var(--text)',
                          border: '1px solid var(--border)',
                        }}
                        className="w-7 h-7 rounded-[6px] text-xs font-mono font-semibold cursor-pointer"
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {error && (
              <p role="alert" className="text-xs" style={{ color: 'var(--danger)' }}>
                {error}
              </p>
            )}

            <Button type="submit" className="w-full sm:w-auto">
              <Rocket className="w-4 h-4" /> Submit Sprint to Profile (+120 XP)
            </Button>
          </Card>
        </form>
      )}

      {/* Footer Nav */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Button>
        {step < STEPS.length - 1 && (
          <Button size="sm" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
            Next Step <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  )
}
