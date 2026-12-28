import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileText,
  Play,
  Terminal,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { InlineCode } from '@/components/ui/InlineCode'
import { BuddyCharacter, type BuddyMood } from '@/components/BuddyCharacter'

type Stage = 'teach' | 'workspace'
type MobileTab = 'instructions' | 'code' | 'output'

interface TeachCard {
  mood: BuddyMood
  title: string
  body: string
  example: string
}

const TEACH_CARDS: TeachCard[] = [
  {
    mood: 'happy',
    title: 'Every webpage starts with a skeleton',
    body: 'Instead of wrapping everything in plain `<div>` boxes, HTML gives us semantic landmarks like `<header>`, `<main>`, and `<footer>` so browsers and screen readers know what each section is.',
    example: `<header>\n  <h1>HackLab Portfolio</h1>\n</header>`,
  },
  {
    mood: 'teaching',
    title: 'One primary heading per page',
    body: 'Use a single `<h1>` for the page title inside `<header>`, and place your main content inside `<main>` using `<p>` or `<section>` tags.',
    example: `<main>\n  <p>Building real projects on TREE.</p>\n</main>`,
  },
  {
    mood: 'thinking',
    title: 'Close the page with a footer',
    body: 'A `<footer>` sits below `<main>` and holds links like your GitHub profile or contact info. Ready to try it in the workspace?',
    example: `<footer>\n  <a href="https://github.com">GitHub</a>\n</footer>`,
  },
]

const STARTER_HTML = `<!doctype html>
<html lang="en">
  <body>
    <header>
      <h1>HackLab Portfolio</h1>
    </header>
    <main>
      <p>Building real projects on TREE.</p>
    </main>
  </body>
</html>`

export function LessonPage() {
  const [stage, setStage] = useState<Stage>('teach')
  const [cardIdx, setCardIdx] = useState(0)
  const [mobileTab, setMobileTab] = useState<MobileTab>('instructions')
  const [showHint, setShowHint] = useState(false)

  const card = TEACH_CARDS[cardIdx]

  if (stage === 'teach') {
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" /> Back to Tree
            </Button>
          </Link>
          <Badge tone="accent">Lesson 01 · Buddy Teaches</Badge>
        </div>

        <Card className="space-y-6">
          {/* Large Animated Central Buddy */}
          <div className="flex flex-col items-center text-center">
            <BuddyCharacter mood={card.mood} size="lg" />
            <div className="mt-2 text-xs font-mono" style={{ color: 'var(--muted)' }}>
              Card {cardIdx + 1} of {TEACH_CARDS.length}
            </div>
          </div>

          {/* Speech-bubble Concept Card */}
          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[10px] p-4 sm:p-5 space-y-3"
          >
            <h1 className="text-lg font-semibold">{card.title}</h1>
            <p style={{ color: 'var(--muted)' }} className="text-sm leading-relaxed">
              <InlineCode text={card.body} />
            </p>
            <pre
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
              }}
              className="rounded-[8px] p-3 text-xs sm:text-sm font-mono overflow-x-auto"
            >
              <code>{card.example}</code>
            </pre>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={cardIdx === 0}
              onClick={() => setCardIdx((i) => Math.max(0, i - 1))}
            >
              Previous
            </Button>

            {cardIdx < TEACH_CARDS.length - 1 ? (
              <Button size="sm" onClick={() => setCardIdx((i) => i + 1)}>
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button size="sm" onClick={() => setStage('workspace')}>
                Go to Code Workspace <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Lesson Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="accent">Lesson 01</Badge>
            <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
              Web Foundations · Phase 1 Static Workspace
            </span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight mt-1">
            Semantic HTML & Document Structure
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setStage('teach')}>
            <ArrowLeft className="w-3.5 h-3.5" /> Buddy&apos;s Lesson
          </Button>
          <Button size="sm" disabled title="Automated checks activate in Phase 2">
            <Play className="w-3.5 h-3.5" /> Run Checks
          </Button>
        </div>
      </div>

      {/* Mobile Tab Bar (360px friendly) */}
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

      {/* Desktop: Instructions Left, Editor Right, Output & Tests Below */}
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
              <InlineCode text="Structure a page using `<header>`, `<main>`, `<footer>`, and one `<h1>`." />
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[8px] p-3 text-xs space-y-1"
          >
            <div className="font-semibold">Challenge</div>
            <p style={{ color: 'var(--muted)' }}>
              <InlineCode text="Add a `<footer>` element after `</main>` containing an `<a>` link to GitHub." />
            </p>
          </div>

          {/* Buddy beside the workspace giving hints */}
          <div className="pt-1">
            <button
              onClick={() => setShowHint((h) => !h)}
              style={{ color: 'var(--muted)' }}
              className="inline-flex items-center gap-1 text-xs font-medium hover:underline cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              {showHint ? 'Hide Buddy Hint (1/3)' : 'Ask Buddy for a Hint (1/3)'}
            </button>
            {showHint && (
              <div
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border)',
                }}
                className="mt-2 flex items-start gap-3 rounded-[10px] p-3"
              >
                <BuddyCharacter mood="thinking" size="sm" className="shrink-0" />
                <div className="text-xs space-y-1">
                  <div className="font-semibold">Buddy · Hint 1</div>
                  <p style={{ color: 'var(--muted)' }}>
                    <InlineCode text="Place `<footer><a href='https://github.com'>GitHub</a></footer>` directly below `</main>`." />
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        <div
          className={`lg:col-span-7 flex flex-col gap-4 ${
            mobileTab === 'code' || mobileTab === 'output' ? 'block' : 'hidden lg:flex'
          }`}
        >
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
              className="px-4 py-2.5 flex items-center justify-between text-xs font-mono"
            >
              <span>index.html</span>
              <span style={{ color: 'var(--muted)' }}>Monaco activates in Phase 2</span>
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
              <code>{STARTER_HTML}</code>
            </pre>
          </Card>

          <Card
            className={`${
              mobileTab === 'output' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">Live Preview & Automated Checks</h2>
              <Badge tone="neutral">Ready</Badge>
            </div>
            <div className="space-y-2 text-xs">
              {[
                { text: 'Page contains a single `<h1>` heading' },
                { text: 'Page includes `<header>` and `<main>` landmarks' },
                { text: 'Page includes a `<footer>` with an `<a>` link' },
              ].map((check) => (
                <div
                  key={check.text}
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    color: 'var(--muted)',
                  }}
                  className="flex items-center gap-2 rounded-[8px] px-3 py-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    <InlineCode text={check.text} />
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
