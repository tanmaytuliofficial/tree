class SoundEngine {
  private ctx: AudioContext | null = null
  private ambienceGain: GainNode | null = null
  private ambienceOscs: OscillatorNode[] = []
  private enabled = true

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) {
      this.stopAmbience()
    }
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  click() {
    this.playTone(540, 0.06, 'triangle', 0.05)
  }

  correct() {
    this.playTone(523.25, 0.14, 'sine', 0.09, 0)
    this.playTone(659.25, 0.14, 'sine', 0.09, 0.08)
    this.playTone(783.99, 0.24, 'sine', 0.1, 0.16)
  }

  wrong() {
    this.playTone(220, 0.16, 'triangle', 0.08, 0)
    this.playTone(174.61, 0.24, 'triangle', 0.07, 0.11)
  }

  unlock() {
    this.playTone(392, 0.15, 'sine', 0.07, 0)
    this.playTone(493.88, 0.15, 'sine', 0.07, 0.09)
    this.playTone(587.33, 0.18, 'sine', 0.08, 0.18)
    this.playTone(783.99, 0.35, 'triangle', 0.09, 0.27)
  }

  reward() {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((n, idx) => this.playTone(n, 0.22, 'sine', 0.08, idx * 0.07))
  }

  complete() {
    const fanfare = [
      { f: 523.25, d: 0.16, t: 0 },
      { f: 659.25, d: 0.16, t: 0.11 },
      { f: 783.99, d: 0.16, t: 0.22 },
      { f: 1046.5, d: 0.45, t: 0.34 },
    ]
    fanfare.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.1, n.t))
  }

  startAmbience() {
    const ctx = this.getContext()
    if (!ctx || this.ambienceGain) return

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 1.5)
    master.connect(ctx.destination)
    this.ambienceGain = master

    // Warm forest chord drone (C3, G3, E4 very soft)
    const freqs = [130.81, 196.0, 329.63]
    this.ambienceOscs = freqs.map((f) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, ctx.currentTime)
      osc.connect(master)
      osc.start()
      return osc
    })
  }

  stopAmbience() {
    if (this.ambienceGain && this.ctx) {
      try {
        this.ambienceGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.3)
      } catch {
        // ignore
      }
    }
    setTimeout(() => {
      this.ambienceOscs.forEach((o) => {
        try {
          o.stop()
          o.disconnect()
        } catch {
          // ignore
        }
      })
      this.ambienceOscs = []
      this.ambienceGain = null
    }, 350)
  }
}

export const soundEngine = new SoundEngine()
