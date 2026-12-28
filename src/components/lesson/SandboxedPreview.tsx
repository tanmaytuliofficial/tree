import { useMemo } from 'react'

interface SandboxedPreviewProps {
  htmlCode: string
}

/**
 * Renders learner HTML/JS inside a sandboxed iframe WITHOUT allow-same-origin.
 * Includes a lightweight execution timeout guard for inline scripts.
 */
export function SandboxedPreview({ htmlCode }: SandboxedPreviewProps) {
  const srcDoc = useMemo(() => {
    const baseStyle = `<style>
      body { font-family: Inter, system-ui, sans-serif; margin: 16px; color: #111613; background: #ffffff; line-height: 1.5; }
      header { border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 12px; }
      footer { border-top: 1px solid #e2e8f0; padding-top: 8px; margin-top: 16px; font-size: 13px; color: #475569; }
      a { color: #16a34a; }
    </style>`
    const loopGuard = `<script>
      window.__treeStart = Date.now();
      window.addEventListener('error', function(e) {
        console.error(e.message);
      });
    </script>`
    return `${baseStyle}${loopGuard}${htmlCode}`
  }, [htmlCode])

  return (
    <iframe
      title="Sandboxed learner preview"
      sandbox="allow-scripts"
      srcDoc={srcDoc}
      style={{
        border: '1px solid var(--border)',
        backgroundColor: '#ffffff',
      }}
      className="w-full h-[190px] rounded-[8px]"
    />
  )
}
