import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { WEB_FOUNDATIONS_NODES, LOCKED_BRANCHES, type TreeNodeState } from '@/data/treeData'
import { REQUIRED_WORLD_ASSETS } from '@/data/worldAssets'

interface PhaserTreeCanvasProps {
  currentNodeId: string
  completedNodes: Record<string, number>
  onOpenLevel: (nodeId: string) => void
  onOpenArena: () => void
  recenterSignal: number
}

const WORLD_WIDTH = 1000
const WORLD_HEIGHT = 2120

export function PhaserTreeCanvas({
  currentNodeId,
  completedNodes,
  onOpenLevel,
  onOpenArena,
  recenterSignal,
}: PhaserTreeCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<TreeWorldScene | null>(null)
  const callbacksRef = useRef({ onOpenLevel, onOpenArena })
  callbacksRef.current = { onOpenLevel, onOpenArena }

  useEffect(() => {
    const container = hostRef.current
    if (!container) return

    const scene = new TreeWorldScene(currentNodeId, completedNodes, callbacksRef)
    sceneRef.current = scene

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: container,
      width: container.clientWidth || 360,
      height: container.clientHeight || 640,
      backgroundColor: '#0B0D0C',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      scene: [scene],
    })

    return () => {
      sceneRef.current = null
      game.destroy(true)
    }
    // Mount Phaser once; state updates are pushed via sceneRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    sceneRef.current?.syncProgress(currentNodeId, completedNodes)
  }, [currentNodeId, completedNodes])

  useEffect(() => {
    if (recenterSignal > 0) {
      sceneRef.current?.focusCameraOnBuddy(true)
    }
  }, [recenterSignal])

  return (
    <div
      ref={hostRef}
      className="w-full h-full touch-pan-y select-none"
      aria-label="Interactive Living Tree Phaser World"
    />
  )
}

class TreeWorldScene extends Phaser.Scene {
  private currentNodeId: string
  private completedNodes: Record<string, number>
  private callbacksRef: React.MutableRefObject<{
    onOpenLevel: (id: string) => void
    onOpenArena: () => void
  }>
  private missingAssets = new Set<string>()
  private isReady = false
  private buddyContainer?: Phaser.GameObjects.Container
  private nodeContainers = new Map<string, Phaser.GameObjects.Container>()
  private currentPulse?: Phaser.Tweens.Tween

  constructor(
    initialNodeId: string,
    initialCompleted: Record<string, number>,
    callbacksRef: React.MutableRefObject<{
      onOpenLevel: (id: string) => void
      onOpenArena: () => void
    }>
  ) {
    super('TreeWorldScene')
    this.currentNodeId = initialNodeId
    this.completedNodes = initialCompleted
    this.callbacksRef = callbacksRef
  }

  preload() {
    this.load.on('loaderror', (file: Phaser.Loader.File) => {
      this.missingAssets.add(file.key)
    })

    this.load.image('tree-world', '/world/tree-world.webp')

    // Optional layered art assets in REQUIRED_WORLD_ASSETS are only loaded when populated;
    // mark them missing by default so Phaser renders clean fallbacks with zero 404 console noise.
    for (const asset of REQUIRED_WORLD_ASSETS) {
      this.missingAssets.add(asset.key)
    }
  }

  create() {
    const cam = this.cameras.main
    cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT)

    // 1. Hand-painted 9:16 Living Tree World Backdrop (or fallback placeholder)
    if (!this.missingAssets.has('tree-world') && this.textures.exists('tree-world')) {
      this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'tree-world').setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT)
    } else if (!this.missingAssets.has('bg-forest-far') && this.textures.exists('bg-forest-far')) {
      this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'bg-forest-far').setScrollFactor(0.4)
    } else {
      const bg = this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, 0x0e1511)
      bg.setScrollFactor(0.4)
      this.addPlaceholderLabel(WORLD_WIDTH / 2, 1980, '[PLACEHOLDER: bg-forest-far.webp · 1280x2200]')
    }

    // 2. Subtle Vertical Zone Labels (transparent over painted tree)
    const zones = [
      { y: 0, label: 'CROWN · Git & Deploy' },
      { y: 430, label: 'HIGH BOUGHS · JavaScript' },
      { y: 900, label: 'MID-TRUNK · CSS & Project 1' },
      { y: 1420, label: 'ROOTS · HTML Foundations' },
    ]
    zones.forEach((z) => {
      this.add
        .text(28, z.y + 22, z.label, {
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '12px',
          color: '#E8EDE9',
          backgroundColor: '#0B0D0C99',
          padding: { x: 8, y: 4 },
        })
        .setOrigin(0, 0)
    })

    // 3. Optional separate trunk overlay if provided
    if (!this.missingAssets.has('tree-trunk') && this.textures.exists('tree-trunk')) {
      this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'tree-trunk')
    }

    // 4. Drifting Ambient Leaf Motes (Phaser particles)
    const g = this.make.graphics({ x: 0, y: 0 })
    g.fillStyle(0x4ade80, 0.65)
    g.fillRect(0, 0, 5, 5)
    g.generateTexture('mote', 5, 5)
    g.destroy()

    this.add.particles(0, 0, 'mote', {
      x: { min: 120, max: 880 },
      y: { min: 100, max: WORLD_HEIGHT - 100 },
      speedY: { min: -14, max: -6 },
      speedX: { min: -8, max: 8 },
      lifespan: 5000,
      alpha: { start: 0.45, end: 0 },
      frequency: 380,
      quantity: 1,
    })

    // 5. Locked Branch Stubs (Coming soon)
    LOCKED_BRANCHES.forEach((b) => {
      const bx = b.side === 'left' ? 190 : WORLD_WIDTH - 190
      const box = this.add.rectangle(bx, b.yPx, 220, 56, 0x121614, 0.95).setStrokeStyle(1, 0x232a26)
      this.add
        .text(bx, b.yPx - 8, b.title, {
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#E8EDE9',
        })
        .setOrigin(0.5)
      this.add
        .text(bx, b.yPx + 11, 'LOCKED · Coming soon', {
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          color: '#93A097',
        })
        .setOrigin(0.5)
      box.setDepth(5)
    })

    // 6. Tappable Hackathon Arena Landmark
    const arenaX = WORLD_WIDTH - 200
    const arenaY = 1200
    const arenaCard = this.add
      .rectangle(arenaX, arenaY, 210, 64, 0x121614, 0.98)
      .setStrokeStyle(2, 0x4ade80)
      .setInteractive({ useHandCursor: true })
    this.add
      .text(arenaX, arenaY - 9, 'Hackathon Arena', {
        fontFamily: 'Inter, sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#4ADE80',
      })
      .setOrigin(0.5)
    this.add
      .text(arenaX, arenaY + 11, 'Solo Practice Sprint · 6h–48h', {
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '9px',
        color: '#93A097',
      })
      .setOrigin(0.5)
    arenaCard.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (pointer.getDistance() < 14) this.callbacksRef.current.onOpenArena()
    })

    // 7. Render all 17 Level Nodes
    this.renderNodes()

    // 8. Buddy Sprite or Clearly Marked Placeholder
    const startNode = WEB_FOUNDATIONS_NODES.find((n) => n.id === this.currentNodeId) ?? WEB_FOUNDATIONS_NODES[WEB_FOUNDATIONS_NODES.length - 1]
    this.buddyContainer = this.add.container(startNode.xPct * 10, startNode.yPx - 58).setDepth(20)

    if (!this.missingAssets.has('buddy-sheet') && this.textures.exists('buddy-sheet')) {
      const sprite = this.add.sprite(0, 0, 'buddy-sheet', 0).setDisplaySize(72, 72)
      this.buddyContainer.add(sprite)
    } else {
      const buddyBg = this.add.rectangle(0, 0, 76, 52, 0x1d4ed8, 0.95).setStrokeStyle(2, 0x67e8f9)
      const visor = this.add.rectangle(0, -4, 48, 20, 0x090f1d).setStrokeStyle(1, 0x38bdf8)
      const face = this.add
        .text(0, -4, '>_', { fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: '#67e8f9' })
        .setOrigin(0.5)
      const tag = this.add
        .text(0, 17, 'BUDDY', { fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#E8EDE9' })
        .setOrigin(0.5)
      this.buddyContainer.add([buddyBg, visor, face, tag])
    }

    // Idle bob tween for Buddy
    this.tweens.add({
      targets: this.buddyContainer,
      y: '-=6',
      duration: 1100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    // 9. Camera Drag & Scroll Controls (No sideways scroll on narrow 360px phones)
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!pointer.isDown) return
      const dy = (pointer.prevPosition.y - pointer.position.y)
      cam.scrollY = Phaser.Math.Clamp(cam.scrollY + dy, 0, Math.max(0, WORLD_HEIGHT - cam.height))
      if (cam.width >= 640) {
        const dx = pointer.prevPosition.x - pointer.position.x
        cam.scrollX = Phaser.Math.Clamp(cam.scrollX + dx, 0, Math.max(0, WORLD_WIDTH - cam.width))
      }
    })

    this.input.on('wheel', (_pointer: Phaser.Input.Pointer, _gos: unknown, _dx: number, dy: number) => {
      cam.scrollY = Phaser.Math.Clamp(cam.scrollY + dy * 0.65, 0, Math.max(0, WORLD_HEIGHT - cam.height))
    })

    this.scale.on('resize', () => {
      this.focusCameraOnBuddy(false)
    })

    this.isReady = true
    this.focusCameraOnBuddy(false)
  }

  private addPlaceholderLabel(x: number, y: number, text: string) {
    this.add
      .text(x, y, text, {
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '11px',
        color: '#93A097',
        backgroundColor: '#121614',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5)
  }

  private getNodeState(nodeId: string): { state: TreeNodeState; stars: number } {
    const stars = this.completedNodes[nodeId] ?? 0
    if (stars >= 3) return { state: 'mastered', stars }
    if (stars >= 1) return { state: 'done', stars }
    if (nodeId === this.currentNodeId) return { state: 'current', stars: 0 }
    return { state: 'locked', stars: 0 }
  }

  private renderNodes() {
    this.nodeContainers.forEach((c) => c.destroy())
    this.nodeContainers.clear()
    this.currentPulse?.remove()
    this.currentPulse = undefined

    WEB_FOUNDATIONS_NODES.forEach((node) => {
      const { state, stars } = this.getNodeState(node.id)
      const x = node.xPct * 10
      const y = node.yPx
      const container = this.add.container(x, y).setDepth(12)

      const fill =
        state === 'current'
          ? 0x4ade80
          : state === 'done' || state === 'mastered'
            ? 0x1f6f46
            : 0x121614
      const stroke =
        state === 'current'
          ? 0xe8ede9
          : state === 'done' || state === 'mastered'
            ? 0x4ade80
            : 0x232a26
      const textColor = state === 'current' ? '#07120b' : state === 'locked' ? '#93A097' : '#E8EDE9'

      const w = node.kind === 'lesson' ? 176 : 196
      const h = node.kind === 'lesson' ? 42 : 48

      const card = this.add.rectangle(0, 0, w, h, fill, 0.98).setStrokeStyle(2, stroke)
      const label = this.add
        .text(0, stars > 0 ? -5 : 0, `${node.code} · ${node.title}`, {
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontStyle: state === 'current' ? 'bold' : 'normal',
          color: textColor,
          wordWrap: { width: w - 16 },
          align: 'center',
        })
        .setOrigin(0.5)

      container.add([card, label])

      if (stars > 0) {
        const starText = this.add
          .text(0, 12, `${'*'.repeat(stars)} (${stars}/3)`, {
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            color: '#fbbf24',
          })
          .setOrigin(0.5)
        container.add(starText)
      }

      if (state === 'current') {
        this.currentPulse = this.tweens.add({
          targets: card,
          scaleX: 1.05,
          scaleY: 1.05,
          duration: 700,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        })
      }

      if (state !== 'locked') {
        card.setInteractive({ useHandCursor: true })
        card.on('pointerup', (pointer: Phaser.Input.Pointer) => {
          if (pointer.getDistance() < 14) this.callbacksRef.current.onOpenLevel(node.id)
        })
      }

      this.nodeContainers.set(node.id, container)
    })
  }

  public syncProgress(nodeId: string, completedNodes: Record<string, number>) {
    const changedNode = this.currentNodeId !== nodeId
    this.currentNodeId = nodeId
    this.completedNodes = completedNodes
    if (!this.isReady) return
    if (changedNode) {
      this.moveBuddyToNode(nodeId)
    } else {
      this.renderNodes()
    }
  }

  public moveBuddyToNode(nodeId: string) {
    this.currentNodeId = nodeId
    if (!this.isReady) return
    this.renderNodes()

    const target = WEB_FOUNDATIONS_NODES.find((n) => n.id === nodeId)
    if (!target || !this.buddyContainer) return

    // Hop arc animation to the next level
    this.tweens.killTweensOf(this.buddyContainer)
    this.tweens.add({
      targets: this.buddyContainer,
      x: target.xPct * 10,
      y: target.yPx - 58,
      duration: 550,
      ease: 'Back.easeOut',
      onComplete: () => {
        if (!this.buddyContainer) return
        this.tweens.add({
          targets: this.buddyContainer,
          y: '-=6',
          duration: 1100,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        })
      },
    })

    this.focusCameraOnBuddy(true)
  }

  public focusCameraOnBuddy(smooth: boolean) {
    if (!this.isReady || !this.cameras?.main) return
    const cam = this.cameras.main
    const target = WEB_FOUNDATIONS_NODES.find((n) => n.id === this.currentNodeId)
    if (!target) return

    const targetX = Phaser.Math.Clamp(
      target.xPct * 10 - cam.width / 2,
      0,
      Math.max(0, WORLD_WIDTH - cam.width)
    )
    const targetY = Phaser.Math.Clamp(
      target.yPx - cam.height * 0.52,
      0,
      Math.max(0, WORLD_HEIGHT - cam.height)
    )

    if (smooth) {
      cam.pan(targetX + cam.width / 2, targetY + cam.height / 2, 450, 'Sine.easeInOut')
    } else {
      cam.scrollX = targetX
      cam.scrollY = targetY
    }
  }
}
