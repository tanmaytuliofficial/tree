class SfxEngine {
  private ctx: AudioContext | null = null
  private muted = false

  setMuted(muted: boolean) {
    this.muted = muted
  }

  private play(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, vol = 0.06) {
    if (this.muted || typeof window === 'undefined') return
    try {
      if (!this.ctx) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!Ctx) return
        this.ctx = new Ctx()
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume()
      }
      const now = this.ctx.currentTime + delay
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start(now)
      osc.stop(now + duration + 0.02)
    } catch {
      // ignore
    }
  }

  pass() {
    this.play(523.25, 0.12, 'sine', 0)
    this.play(659.25, 0.16, 'sine', 0.08)
  }

  fail() {
    this.play(220, 0.14, 'triangle', 0, 0.05)
    this.play(185, 0.18, 'triangle', 0.09, 0.04)
  }

  complete() {
    this.play(523.25, 0.14, 'triangle', 0)
    this.play(659.25, 0.14, 'triangle', 0.1)
    this.play(783.99, 0.16, 'triangle', 0.2)
    this.play(1046.5, 0.35, 'triangle', 0.32)
  }
}

export const sfx = new SfxEngine()
