class VoiceEngine {
  private enabled = true
  private currentAudio: HTMLAudioElement | null = null

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) {
      this.stop()
    }
  }

  stop() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause()
        this.currentAudio.currentTime = 0
      } catch {
        // ignore
      }
      this.currentAudio = null
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.cancel()
    } catch {
      // ignore
    }
  }

  playClip(clipUrl: string, fallbackText?: string) {
    if (!this.enabled || typeof window === 'undefined') return
    this.stop()
    try {
      const audio = new Audio(clipUrl)
      audio.volume = 0.95
      this.currentAudio = audio
      audio.play().catch(() => {
        if (fallbackText) this.speak(fallbackText)
      })
    } catch {
      if (fallbackText) this.speak(fallbackText)
    }
  }

  speak(text: string) {
    if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const clean = text.replace(/[`*_~]/g, '').trim()
    if (!clean) return

    try {
      this.stop()
      const utter = new SpeechSynthesisUtterance(clean)
      const voices = window.speechSynthesis.getVoices()
      const preferred =
        voices.find((v) => v.name.includes('Natural') && v.lang.toLowerCase().startsWith('en')) ??
        voices.find((v) => v.name.includes('Google') && v.lang.toLowerCase().startsWith('en')) ??
        voices.find((v) => v.lang.toLowerCase() === 'en-us') ??
        voices.find((v) => v.lang.toLowerCase().startsWith('en')) ??
        voices[0]

      if (preferred) utter.voice = preferred
      utter.rate = 1.0
      utter.pitch = 1.05
      utter.volume = 0.92
      window.speechSynthesis.speak(utter)
    } catch {
      // ignore
    }
  }
}

export const voiceEngine = new VoiceEngine()
