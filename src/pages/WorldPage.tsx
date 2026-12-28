import { lazy, Suspense, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Compass, FileImage } from 'lucide-react'
import { WEB_FOUNDATIONS_NODES } from '@/data/treeData'
import { REQUIRED_WORLD_ASSETS } from '@/data/worldAssets'
import { useProgress } from '@/store/progressStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { InlineCode } from '@/components/ui/InlineCode'

const PhaserTreeCanvas = lazy(() =>
  import('@/components/world/PhaserTreeCanvas').then((m) => ({ default: m.PhaserTreeCanvas }))
)

export function WorldPage() {
  const navigate = useNavigate()
  const { progress, currentNodeId, clearUnlockHighlight } = useProgress()
  const [recenterSignal, setRecenterSignal] = useState(0)
  const [showAssetsList, setShowAssetsList] = useState(false)

  useEffect(() => {
    if (progress.recentlyUnlockedNodeId) {
      const t = setTimeout(() => clearUnlockHighlight(), 1400)
      return () => clearTimeout(t)
    }
  }, [progress.recentlyUnlockedNodeId, clearUnlockHighlight])

  const currentNode =
    WEB_FOUNDATIONS_NODES.find((n) => n.id === currentNodeId) ??
    WEB_FOUNDATIONS_NODES[WEB_FOUNDATIONS_NODES.length - 1]

  return (
    <div className="space-y-3">
      <h1 className="sr-only">TREE — The Living Skill World</h1>
      <div
        style={{
          border: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
        }}
        className="relative w-full h-[70vh] min-h-[460px] rounded-[10px] overflow-hidden"
      >
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-sm" style={{ color: 'var(--muted)' }}>
              Loading Phaser Tree World...
            </div>
          }
        >
          <PhaserTreeCanvas
            currentNodeId={currentNodeId}
            completedNodes={progress.completedNodes}
            onOpenLevel={(nodeId) => navigate(`/level/${nodeId}`)}
            onOpenArena={() => navigate('/arena')}
            recenterSignal={recenterSignal}
          />
        </Suspense>

        <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setRecenterSignal((s) => s + 1)}>
              <Compass className="w-3.5 h-3.5" /> Back to Buddy
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowAssetsList((v) => !v)}>
              <FileImage className="w-3.5 h-3.5" /> {showAssetsList ? 'Hide' : 'Art'} Spec
            </Button>
          </div>

          <Button
            size="sm"
            className="pointer-events-auto ml-auto"
            onClick={() => navigate(`/level/${currentNode.id}`)}
          >
            Open {currentNode.code}: {currentNode.title} <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {showAssetsList && (
        <Card className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">
              <InlineCode text="Required Painted Assets (`public/world/`)" />
            </h2>
            <Badge tone="neutral">{REQUIRED_WORLD_ASSETS.length} files</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {REQUIRED_WORLD_ASSETS.map((a) => (
              <div
                key={a.key}
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border)',
                }}
                className="rounded-[8px] px-3 py-2 space-y-0.5"
              >
                <div className="font-mono font-semibold text-[var(--text)]">{a.path}</div>
                <div style={{ color: 'var(--muted)' }}>
                  {a.size} · {a.format}
                </div>
                <div style={{ color: 'var(--muted)' }}>{a.purpose}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
