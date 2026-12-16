import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Play, Terminal, Eye } from 'lucide-react'
import { soundEngine } from '@/audio/soundEngine'
import { useGame } from '@/store/gameStore'

interface CodeSandboxLabProps {
  language: 'python' | 'javascript' | 'html'
  starterCode: string
  requiredPattern: string
  expectedOutputHint: string
  onSolved: () => void
}

export function CodeSandboxLab({
  language,
  starterCode,
  requiredPattern,
  expectedOutputHint,
  onSolved,
}: CodeSandboxLabProps) {
  const { incrementQuest } = useGame()
  const [code, setCode] = useState(starterCode)
  const [output, setOutput] = useState<string[]>([])
  const [htmlPreview, setHtmlPreview] = useState<string>('')
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  const handleRun = () => {
    soundEngine.click()
    incrementQuest('dq-breadboard', 1)

    const regex = new RegExp(requiredPattern, 'i')
    const matchesPattern = regex.test(code)

    if (language === 'javascript') {
      const logs: string[] = []
      const fakeConsole = {
        log: (...args: unknown[]) => logs.push(args.map((a) => JSON.stringify(a) ?? String(a)).join(' ')),
      }
      try {
        const fn = new Function('console', code)
        fn(fakeConsole)
        setOutput(logs.length ? logs : ['(Executed cleanly with no console output)'])
      } catch (err) {
        soundEngine.wrong()
        setOutput([`Error: ${err instanceof Error ? err.message : String(err)}`])
        setFeedback({ ok: false, msg: 'Check your JavaScript syntax and try again!' })
        return
      }
    } else if (language === 'html') {
      setHtmlPreview(code)
      setOutput(['Rendered live HTML/CSS preview!'])
    } else {
      // Lightweight Python print() simulator
      const prints = Array.from(code.matchAll(/print\s*\(([^)]+)\)/g)).map((m) =>
        m[1].replace(/["']/g, '')
      )
      setOutput(prints.length ? prints : ['(Python script ran)'])
    }

    if (matchesPattern) {
      soundEngine.correct()
      setFeedback({ ok: true, msg: 'Awesome! Your code passed the check!' })
      onSolved()
    } else {
      soundEngine.wrong()
      setFeedback({ ok: false, msg: expectedOutputHint })
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-xl overflow-hidden border border-emerald-700/70 bg-[#1e1e1e]">
          <div className="flex items-center justify-between px-3 py-2 bg-[#0b261a] border-b border-emerald-800/80">
            <span className="font-mono text-xs font-semibold text-emerald-200 uppercase">
              {language} Editor
            </span>
            <button
              onClick={handleRun}
              className="game-btn inline-flex items-center gap-1.5 rounded-lg bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-3 py-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Run Code
            </button>
          </div>
          <Editor
            height="210px"
            defaultLanguage={language}
            theme="vs-dark"
            value={code}
            onChange={(val: string | undefined) => setCode(val ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 10 },
            }}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-2">
          {language === 'html' ? (
            <div className="flex-1 rounded-xl bg-white text-slate-900 border border-emerald-700/70 overflow-hidden min-h-[210px] flex flex-col">
              <div className="px-3 py-1.5 bg-[#0b261a] text-emerald-200 font-mono text-[10px] uppercase flex items-center gap-1.5">
                <Eye className="w-3 h-3" /> Live Browser Preview
              </div>
              <iframe
                title="Web Preview"
                sandbox="allow-scripts"
                srcDoc={htmlPreview || '<p style="font-family:sans-serif;color:#64748b;padding:12px;">Click Run Code to preview...</p>'}
                className="w-full flex-1 border-0"
              />
            </div>
          ) : (
            <div className="flex-1 rounded-xl bg-[#04140d] border border-emerald-800/80 p-3 font-mono text-xs text-emerald-200 space-y-1 min-h-[210px]">
              <div className="flex items-center gap-1.5 text-emerald-400/80 text-[10px] uppercase tracking-wider mb-1">
                <Terminal className="w-3 h-3" /> Console Output
              </div>
              {output.length === 0 ? (
                <div className="text-emerald-500/70">Click Run Code to execute...</div>
              ) : (
                output.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
            feedback.ok
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
              : 'bg-rose-500/15 border-rose-400/50 text-rose-100'
          }`}
        >
          {feedback.msg}
        </div>
      )}
    </div>
  )
}
