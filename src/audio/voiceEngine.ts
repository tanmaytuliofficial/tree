class VoiceEngine {
  private enabled = true

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) {
      this.stop()
    }
  }

  stop() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.cancel()
    } catch {
      // ignore
    }
  }

  speak(text: string) {
    if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const clean = text.replace(/[`*_~]/g, '').trim()
    if (!clean) return

    try {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(clean)
      const voices = window.speechSynthesis.getVoices()
      const preferred =
        voices.find((v) => v.lang.toLowerCase().includes('en-in')) ??
        voices.find((v) => v.lang.toLowerCase().includes('hi-in')) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('en')) ??
        voices[0]

      if (preferred) utter.voice = preferred
      utter.rate = 1.02
      utter.pitch = 1.08
      utter.volume = 0.95
      window.speechSynthesis.speak(utter)
    } catch {
      // ignore speech synthesis errors
    }
  }
}

export const voiceEngine = new VoiceEngine()
