import { lazy, Suspense } from 'react'
import { useTheme } from '@/context/ThemeContext'

const MonacoEditor = lazy(() => import('@monaco-editor/react'))

interface LazyCodeEditorProps {
  value: string
  language?: string
  onChange: (value: string) => void
}

export function LazyCodeEditor({
  value,
  language = 'html',
  onChange,
}: LazyCodeEditorProps) {
  const { theme } = useTheme()

  return (
    <Suspense
      fallback={
        <textarea
          aria-label="Code editor"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            backgroundColor: 'var(--bg)',
            color: 'var(--text)',
          }}
          className="w-full h-[260px] p-4 font-mono text-xs sm:text-sm focus:outline-none resize-none"
        />
      }
    >
      <MonacoEditor
        height="260px"
        language={language}
        theme={theme === 'dark' ? 'vs-dark' : 'vs'}
        value={value}
        onChange={(val: string | undefined) => onChange(val ?? '')}
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          fontFamily: 'JetBrains Mono, monospace',
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
          padding: { top: 10 },
        }}
      />
    </Suspense>
  )
}
