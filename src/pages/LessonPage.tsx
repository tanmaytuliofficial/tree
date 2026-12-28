import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import confetti from 'canvas-confetti'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileText,
  Lightbulb,
  Play,
  RotateCcw,
  Star,
  Terminal,
  XCircle,
} from 'lucide-react'
import { getLessonById } from '@/data/lessons'
import type { BiteSizeStep, LessonTestResult } from '@/types/lesson'
import { useProgress } from '@/store/progressStore'
import { sfx } from '@/audio/sfx'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { InlineCode } from '@/components/ui/InlineCode'
import { BuddyCharacter, type BuddyMood } from '@/components/BuddyCharacter'
import { LazyCodeEditor } from '@/components/lesson/LazyCodeEditor'
import { SandboxedPreview } from '@/components/lesson/SandboxedPreview'

type Stage = 'teach' | 'checks' | 'workspace' | 'celebration'
type MobileTab = 'instructions' | 'code' | 'output'

export function LessonPage() {
  const navigate = useNavigate()
  const { nodeId } = useParams<{ nodeId?: string }>()
  const { progress, currentNodeId, getNodeState, completeLesson } = useProgress()
  const lesson = getLessonById(nodeId ?? currentNodeId)
  const currentLesson = getLessonById(currentNodeId)
  const nodeState = getNodeState(lesson.id).state

  const [stage, setStage] = useState<Stage>('teach')
  const [slideIdx, setSlideIdx] = useState(0)
  const [checkIdx, setCheckIdx] = useState(0)
  const [mobileTab, setMobileTab] = useState<MobileTab>('instructions')

  // Workspace state
  const [code, setCode] = useState(lesson.starterCode)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [usedSolution, setUsedSolution] = useState(false)
  const [showSolutionReasoning, setShowSolutionReasoning] = useState(false)
  const [testResults, setTestResults] = useState<LessonTestResult[] | null>(null)
  const [bonusPassed, setBonusPassed] = useState(false)
  const [buddyMood, setBuddyMood] = useState<BuddyMood>('idle')
  const [buddyMsg, setBuddyMsg] = useState('Edit index.html and click Run Checks when ready.')

  // Celebration state
  const [earnedStars, setEarnedStars] = useState(1)
  const [awardedXp, setAwardedXp] = useState(0)
  const [displayXp, setDisplayXp] = useState(0)

  useEffect(() => {
    sfx.setMuted(progress.muted)
  }, [progress.muted])

  useEffect(() => {
    setStage('teach')
    setSlideIdx(0)
    setCheckIdx(0)
    setMobileTab('instructions')
    setCode(lesson.starterCode)
    setHintsUsed(0)
    setUsedSolution(false)
    setShowSolutionReasoning(false)
    setTestResults(null)
    setBonusPassed(false)
    setBuddyMood('idle')
    setBuddyMsg('Complete the task and click Run Checks when ready.')
  }, [lesson.id, lesson.starterCode])

  // XP count-up animation in celebration
  useEffect(() => {
    if (stage !== 'celebration') return
    if (awardedXp === 0) {
      setDisplayXp(0)
      return
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplayXp(awardedXp)
      return
    }
    let current = 0
    const step = Math.max(1, Math.ceil(awardedXp / 20))
    const timer = setInterval(() => {
      current = Math.min(awardedXp, current + step)
      setDisplayXp(current)
      if (current >= awardedXp) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [stage, awardedXp])

  const handleRunChecks = () => {
    const { results, bonusPassed: bonus } = lesson.runTests(code)
    setTestResults(results)
    setBonusPassed(bonus)

    const allPassed = results.every((r) => r.passed)
    if (!allPassed) {
      sfx.fail()
      setBuddyMood('confused')
      const firstFail = results.find((r) => !r.passed)
      setBuddyMsg(firstFail?.message ?? 'Check the failing test below and try again.')
      return
    }

    // Passed!
    const stars = usedSolution ? 1 : bonus ? 3 : 2
    const xpEarned = usedSolution
      ? lesson.xpReward
      : lesson.xpReward + lesson.noSolutionBonusXp

    const { awardedXp: actualXp } = completeLesson({
      nodeId: lesson.id,
      stars,
      xpEarned,
    })

    setEarnedStars(stars)
    setAwardedXp(actualXp)
    setBuddyMood('celebrating')
    sfx.complete()
    setStage('celebration')

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      try {
        void confetti({
          particleCount: 65,
          spread: 65,
          origin: { y: 0.65 },
          colors: ['#4ADE80', '#fbbf24', '#E8EDE9'],
        })
      } catch {
        // ignore
      }
    }
  }

  const handleRevealHint = () => {
    if (hintsUsed < lesson.hints.length) {
      const next = hintsUsed + 1
      setHintsUsed(next)
      setBuddyMood('thinking')
      setBuddyMsg(lesson.hints[next - 1])
    }
  }

  const handleUseSolution = () => {
    setUsedSolution(true)
    setShowSolutionReasoning(true)
    setCode(lesson.solutionCode)
    setBuddyMood('teaching')
    setBuddyMsg(lesson.solutionReasoning)
  }

  if (nodeState === 'locked') {
    return (
      <div className="max-w-lg mx-auto py-8">
        <Card className="text-center space-y-5">
          <div className="flex justify-center">
            <BuddyCharacter mood="thinking" size="lg" />
          </div>
          <div className="space-y-1">
            <Badge tone="neutral">Locked Node · {lesson.code}</Badge>
            <h1 className="text-xl font-semibold mt-2">{lesson.title}</h1>
            <p style={{ color: 'var(--muted)' }} className="text-sm">
              Complete the earlier nodes on your Living Tree to unlock this level.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="secondary" onClick={() => navigate('/')}>
              Back to Tree World
            </Button>
            <Button onClick={() => navigate(`/level/${currentLesson.id}`)}>
              Open Level {currentLesson.code} <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  // Stage 1: Buddy Teaches
  if (stage === 'teach') {
    const slide = lesson.teachSlides[slideIdx]
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" /> Back to Tree
          </Button>
          <Badge tone="accent">Lesson {lesson.code} · Concept</Badge>
        </div>

        <Card className="space-y-6">
          <div className="flex flex-col items-center text-center">
            <BuddyCharacter mood={slide.mood} size="lg" />
            <div className="mt-2 text-xs font-mono" style={{ color: 'var(--muted)' }}>
              Card {slideIdx + 1} of {lesson.teachSlides.length}
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[10px] p-4 sm:p-5 space-y-3"
          >
            <h1 className="text-lg font-semibold">{slide.title}</h1>
            <p style={{ color: 'var(--muted)' }} className="text-sm leading-relaxed">
              <InlineCode text={slide.body} />
            </p>
            <pre
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
              }}
              className="rounded-[8px] p-3 text-xs sm:text-sm font-mono overflow-x-auto"
            >
              <code>{slide.example}</code>
            </pre>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            >
              Previous
            </Button>

            {slideIdx < lesson.teachSlides.length - 1 ? (
              <Button size="sm" onClick={() => setSlideIdx((i) => i + 1)}>
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => {
                  setCheckIdx(0)
                  setStage('checks')
                }}
              >
                Quick Checks (3) <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    )
  }

  // Stage 2: Bite-size Quick Checks (Predict, Fix, Arrange)
  if (stage === 'checks') {
    const step = lesson.quickChecks[checkIdx]
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => setStage('teach')}>
            <ArrowLeft className="w-4 h-4" /> Concept Cards
          </Button>
          <Badge tone="accent">
            Quick Check {checkIdx + 1} of {lesson.quickChecks.length}
          </Badge>
        </div>

        <QuickCheckCard
          key={checkIdx}
          step={step}
          onPassed={() => {
            if (checkIdx < lesson.quickChecks.length - 1) {
              setCheckIdx((i) => i + 1)
            } else {
              setStage('workspace')
            }
          }}
        />
      </div>
    )
  }

  // Stage 4: Celebration
  if (stage === 'celebration') {
    return (
      <div className="max-w-lg mx-auto py-8">
        <Card className="text-center space-y-5">
          <div className="flex justify-center">
            <BuddyCharacter mood="celebrating" size="lg" />
          </div>
          <div className="space-y-1">
            <Badge tone="accent">Lesson {lesson.code} Complete</Badge>
            <h1 className="text-2xl font-semibold tracking-tight mt-2">{lesson.title}</h1>
            <p style={{ color: 'var(--muted)' }} className="text-sm">
              {awardedXp > 0
                ? 'Next node unlocked on your Living Tree!'
                : 'Replay complete. Replaying a finished lesson awards 0 bonus XP.'}
            </p>
          </div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-2" aria-label={`${earnedStars} of 3 stars`}>
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className="w-7 h-7"
                style={{
                  color: s <= earnedStars ? '#fbbf24' : 'var(--border)',
                  fill: s <= earnedStars ? '#fbbf24' : 'transparent',
                }}
              />
            ))}
          </div>

          {/* XP Count-up */}
          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[10px] py-3 px-4 inline-flex items-center gap-4 font-mono text-sm"
          >
            <span style={{ color: 'var(--accent)' }} className="font-semibold">
              +{displayXp} XP
            </span>
            <span style={{ color: 'var(--muted)' }}>{earnedStars}/3 Stars</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button variant="secondary" onClick={() => setStage('workspace')}>
              Review Code
            </Button>
            <Button onClick={() => navigate('/')}>
              Back to Tree World <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  // Stage 3: Code Challenge Workspace
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="accent">Lesson {lesson.code}</Badge>
            <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
              {lesson.moduleLabel}
            </span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight mt-1">{lesson.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setStage('teach')}>
            <ArrowLeft className="w-3.5 h-3.5" /> Concept
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setCode(lesson.starterCode)
              setTestResults(null)
              setBuddyMood('idle')
              setBuddyMsg('Reset to starter code.')
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>
          <Button size="sm" onClick={handleRunChecks}>
            <Play className="w-3.5 h-3.5" /> Run Checks
          </Button>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div
        role="tablist"
        aria-label="Lesson workspace panels"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
        className="grid grid-cols-3 rounded-[8px] p-1 lg:hidden"
      >
        {(
          [
            { id: 'instructions', label: 'Instructions', icon: FileText },
            { id: 'code', label: 'Code', icon: Code2 },
            { id: 'output', label: 'Output', icon: Terminal },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon
          const active = mobileTab === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? 'var(--surface-elevated)' : 'transparent',
                color: active ? 'var(--text)' : 'var(--muted)',
              }}
              className="flex items-center justify-center gap-1.5 rounded-[6px] py-2 text-xs font-medium cursor-pointer"
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Desktop: Instructions Left, Monaco Editor Right, Preview + Checks Below */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card
          className={`lg:col-span-5 space-y-4 ${
            mobileTab === 'instructions' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="space-y-1">
            <div style={{ color: 'var(--muted)' }} className="text-xs font-mono uppercase">
              Objective
            </div>
            <p className="text-sm font-medium">
              <InlineCode text={lesson.objective} />
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[8px] p-3 text-xs space-y-2"
          >
            <div className="font-semibold">Task</div>
            <p style={{ color: 'var(--muted)' }}>
              <InlineCode text={lesson.taskPrompt} />
            </p>
            <div style={{ borderTop: '1px solid var(--border)' }} className="pt-2">
              <span style={{ color: 'var(--accent)' }} className="font-semibold">
                3-Star Bonus:{' '}
              </span>
              <span style={{ color: 'var(--muted)' }}>
                <InlineCode text={lesson.bonusPrompt} />
              </span>
            </div>
          </div>

          {/* Buddy Hint & Solution Controls */}
          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[10px] p-3 space-y-3"
          >
            <div className="flex items-start gap-3">
              <BuddyCharacter mood={buddyMood} size="sm" className="shrink-0" />
              <div className="text-xs space-y-1 min-w-0">
                <div className="font-semibold">Buddy</div>
                <p style={{ color: 'var(--muted)' }}>
                  <InlineCode text={buddyMsg} />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                variant="secondary"
                size="sm"
                disabled={hintsUsed >= lesson.hints.length}
                onClick={handleRevealHint}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {hintsUsed >= lesson.hints.length
                  ? 'All 3 Hints Shown'
                  : `Hint (${hintsUsed}/3)`}
              </Button>

              {hintsUsed >= 2 && (
                <Button variant="ghost" size="sm" onClick={handleUseSolution}>
                  <ChevronDown className="w-3.5 h-3.5" />
                  {showSolutionReasoning ? 'Solution Applied' : 'Show Solution'}
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div
          className={`lg:col-span-7 flex flex-col gap-4 ${
            mobileTab === 'code' || mobileTab === 'output' ? 'block' : 'hidden lg:flex'
          }`}
        >
          {/* Monaco Editor */}
          <Card
            className={`p-0 overflow-hidden ${
              mobileTab === 'code' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderBottom: '1px solid var(--border)',
              }}
              className="px-4 py-2 flex items-center justify-between text-xs font-mono"
            >
              <span>index.html</span>
              <span style={{ color: 'var(--muted)' }}>Monaco Editor</span>
            </div>
            <LazyCodeEditor value={code} language="html" onChange={setCode} />
          </Card>

          {/* Preview + Automated Checks */}
          <Card
            className={`space-y-4 ${
              mobileTab === 'output' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Sandboxed Live Preview & Checks</h2>
              <div className="flex items-center gap-2">
                {bonusPassed && <Badge tone="accent">Bonus Star Ready</Badge>}
                <Badge tone={testResults?.every((r) => r.passed) ? 'accent' : 'neutral'}>
                  {testResults
                    ? `${testResults.filter((r) => r.passed).length}/${testResults.length} Passed`
                    : 'Not Run'}
                </Badge>
              </div>
            </div>

            <SandboxedPreview htmlCode={code} />

            <div className="space-y-2 text-xs">
              {(testResults ?? lesson.runTests(lesson.starterCode).results.map((r) => ({ ...r, passed: false, message: 'Click Run Checks to verify.' }))).map((check) => (
                <div
                  key={check.id}
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: `1px solid ${
                      testResults
                        ? check.passed
                          ? 'var(--accent)'
                          : 'var(--danger)'
                        : 'var(--border)'
                    }`,
                  }}
                  className="flex items-start gap-2 rounded-[8px] px-3 py-2"
                >
                  {testResults ? (
                    check.passed ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--danger)' }} />
                    )
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--muted)' }} />
                  )}
                  <div className="min-w-0">
                    <div className="font-medium">
                      <InlineCode text={check.label} />
                    </div>
                    {testResults && (
                      <div style={{ color: 'var(--muted)' }} className="mt-0.5">
                        <InlineCode text={check.message} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function QuickCheckCard({
  step,
  onPassed,
}: {
  step: BiteSizeStep
  onPassed: () => void
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [passed, setPassed] = useState(false)

  // Arrange step state (intentionally starts scrambled)
  const [orderItems, setOrderItems] = useState(() => {
    if (step.kind !== 'arrange') return []
    const arr = [...step.items]
    return arr.length >= 2 ? [arr[1], arr[0], ...arr.slice(2)] : arr
  })

  if (step.kind === 'arrange') {
    const move = (idx: number, dir: -1 | 1) => {
      if (passed) return
      const target = idx + dir
      if (target < 0 || target >= orderItems.length) return
      const next = [...orderItems]
      const tmp = next[idx]
      next[idx] = next[target]
      next[target] = tmp
      setOrderItems(next)
    }

    const checkArrange = () => {
      const ok = orderItems.every((item, idx) => item.correctOrder === idx + 1)
      if (ok) {
        sfx.pass()
        setPassed(true)
        setFeedback('Clean order! Header, then Main, then Footer.')
      } else {
        sfx.fail()
        setFeedback('Not quite—start with `<header>`, then `<main>`, and end with `<footer>`.')
      }
    }

    return (
      <Card className="space-y-4">
        <div className="flex items-start gap-3">
          <BuddyCharacter mood={passed ? 'happy' : 'thinking'} size="sm" className="shrink-0" />
          <div>
            <div className="text-xs font-mono uppercase" style={{ color: 'var(--muted)' }}>
              Arrange the Code
            </div>
            <h2 className="text-base font-semibold mt-0.5">{step.prompt}</h2>
          </div>
        </div>

        <div className="space-y-2">
          {orderItems.map((item, idx) => (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
              }}
              className="flex items-center justify-between gap-2 rounded-[8px] px-3 py-2.5 text-sm"
            >
              <span>
                <InlineCode text={item.label} />
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0 || passed}
                  aria-label="Move up"
                  style={{ border: '1px solid var(--border)' }}
                  className="p-1.5 rounded-[6px] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => move(idx, 1)}
                  disabled={idx === orderItems.length - 1 || passed}
                  aria-label="Move down"
                  style={{ border: '1px solid var(--border)' }}
                  className="p-1.5 rounded-[6px] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {feedback && (
          <p className="text-xs" style={{ color: passed ? 'var(--accent)' : 'var(--danger)' }}>
            <InlineCode text={feedback} />
          </p>
        )}

        <div className="flex justify-end">
          {!passed ? (
            <Button size="sm" onClick={checkArrange}>
              Check Order
            </Button>
          ) : (
            <Button size="sm" onClick={onPassed}>
              Open Code Workspace <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>
    )
  }

  const codeBlock = step.kind === 'predict' ? step.snippet : step.buggyCode

  return (
    <Card className="space-y-4">
      <div className="flex items-start gap-3">
        <BuddyCharacter mood={passed ? 'happy' : feedback ? 'confused' : 'thinking'} size="sm" className="shrink-0" />
        <div>
          <div className="text-xs font-mono uppercase" style={{ color: 'var(--muted)' }}>
            {step.kind === 'predict' ? 'Predict the Output' : 'Fix the Bug'}
          </div>
          <h2 className="text-base font-semibold mt-0.5">{step.prompt}</h2>
        </div>
      </div>

      <pre
        style={{
          backgroundColor: 'var(--bg)',
          border: '1px solid var(--border)',
        }}
        className="rounded-[8px] p-3 text-xs sm:text-sm font-mono overflow-x-auto"
      >
        <code>{codeBlock}</code>
      </pre>

      <div className="space-y-2">
        {step.options.map((opt) => {
          const picked = selectedId === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => {
                if (passed) return
                setSelectedId(opt.id)
                setFeedback(opt.feedback)
                if (opt.isCorrect) {
                  sfx.pass()
                  setPassed(true)
                } else {
                  sfx.fail()
                }
              }}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: `1px solid ${
                  picked
                    ? opt.isCorrect
                      ? 'var(--accent)'
                      : 'var(--danger)'
                    : 'var(--border)'
                }`,
              }}
              className="w-full text-left rounded-[8px] px-4 py-3 text-sm cursor-pointer transition-colors"
            >
              <InlineCode text={opt.label} />
            </button>
          )
        })}
      </div>

      {feedback && (
        <p className="text-xs" style={{ color: passed ? 'var(--accent)' : 'var(--danger)' }}>
          <InlineCode text={feedback} />
        </p>
      )}

      {passed && (
        <div className="flex justify-end">
          <Button size="sm" onClick={onPassed}>
            Continue <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </Card>
  )
}
