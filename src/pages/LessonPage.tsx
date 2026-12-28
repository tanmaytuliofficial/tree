import { useState } from 'react'
import { CheckCircle2, ChevronDown, Code2, FileText, Play, Terminal } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { BuddyNote } from '@/components/ui/BuddyNote'

type MobileTab = 'instructions' | 'code' | 'output'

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
  const [mobileTab, setMobileTab] = useState<MobileTab>('instructions')
  const [showHint, setShowHint] = useState(false)

  return (
    <div className="space-y-4">
      {/* Lesson Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="accent">Lesson 01</Badge>
            <span style={{ color: 'var(--muted)' }} className="text-xs font-mono">
              Web Foundations · Phase 1 Static Preview
            </span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight mt-1">
            Semantic HTML & Document Structure
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="neutral">Step 1 of 3</Badge>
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
        {/* Left: Instructions */}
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
              Structure a page using semantic landmarks (`header`, `main`, `footer`) and one primary `h1` heading.
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--border)' }} className="pt-4 space-y-2 text-sm">
            <h2 className="font-semibold">Why semantic tags matter</h2>
            <p style={{ color: 'var(--muted)' }}>
              A browser can render text inside plain `div` tags, but screen readers, search engines, and teammates rely on semantic landmarks like `header`, `main`, and `footer` to understand what each part of the page does.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
            }}
            className="rounded-[8px] p-3 text-xs space-y-1"
          >
            <div className="font-semibold">Task</div>
            <p style={{ color: 'var(--muted)' }}>
              Add a `footer` element after `main` containing a link to your GitHub profile.
            </p>
          </div>

          <div>
            <button
              onClick={() => setShowHint((h) => !h)}
              style={{ color: 'var(--muted)' }}
              className="inline-flex items-center gap-1 text-xs font-medium hover:underline cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              {showHint ? 'Hide Hint (1/3)' : 'Show Hint (1/3)'}
            </button>
            {showHint && (
              <div className="mt-2">
                <BuddyNote
                  label="Buddy · Hint 1"
                  message="Place <footer><a href='https://github.com'>GitHub</a></footer> directly below </main>."
                />
              </div>
            )}
          </div>
        </Card>

        {/* Right: Code Editor Panel (Static in Phase 1; Lazy Monaco in Phase 2) */}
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
              <span style={{ color: 'var(--muted)' }}>Editor activates in Phase 2</span>
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
              <code>{STARTER_HTML}</code>
            </pre>
          </Card>

          {/* Below: Output & Test Results */}
          <Card
            className={`${
              mobileTab === 'output' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">Output & Automated Checks</h2>
              <Badge tone="neutral">Ready</Badge>
            </div>
            <div className="space-y-2 text-xs">
              {[
                'Page contains a single <h1> heading',
                'Page includes <header> and <main> landmarks',
                'Page includes a <footer> with an anchor link',
              ].map((check) => (
                <div
                  key={check}
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    color: 'var(--muted)',
                  }}
                  className="flex items-center gap-2 rounded-[8px] px-3 py-2 font-mono"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
