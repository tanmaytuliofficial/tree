import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ArrowRight, SkipForward, Volume2 } from 'lucide-react'
import { BuddyCharacter } from './BuddyCharacter'
import { soundEngine } from '@/audio/soundEngine'
import { voiceEngine } from '@/audio/voiceEngine'

interface CinematicIntroProps {
  initialName: string
  onComplete: (playerName: string) => void
}

const SLIDES = [
  {
    title: 'Bahut pehle, Emerald Valley ke beech mein ek jaadui Tree tha...',
    subtitle:
      'Yeh Living Tree har invention, har code aur har curious mind ko aapas mein jodta tha.',
    mood: 'idle' as const,
  },
  {
    title: 'Aaj raat Circuit Grove ke saare energy lamps band ho gaye hain!',
    subtitle:
      'Tree ko ek hero chahiye jo iski light wapas laaye, circuits banaye aur branches ko phir se grow kare.',
    mood: 'thinking' as const,
  },
  {
    title: 'Hey bro! Main hoon Buddy — is poore adventure mein tera partner.',
    subtitle:
      'Har level complete karne pe tera personal Tree grow karega. Chalein phir world ke andar?',
    mood: 'happy' as const,
  },
]

export function CinematicIntro({ initialName, onComplete }: CinematicIntroProps) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState(initialName === 'Explorer' ? '' : initialName)

  const current = SLIDES[step]
  const isLast = step === SLIDES.length - 1

  useEffect(() => {
    voiceEngine.speak(`${current.title} ${current.subtitle}`)
    return () => voiceEngine.stop()
  }, [step, current.title, current.subtitle])

  const handleNext = () => {
    soundEngine.click()
    if (!isLast) {
      setStep((s) => s + 1)
    } else {
      voiceEngine.stop()
      soundEngine.unlock()
      onComplete(name.trim() || 'Explorer')
    }
  }

  const handleSkip = () => {
    soundEngine.click()
    voiceEngine.stop()
    onComplete(name.trim() || 'Explorer')
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04120c] text-[#f5f0e1] overflow-hidden px-4">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(251, 191, 36, 0.16) 0%, rgba(16, 68, 45, 0.55) 45%, #04120c 85%)',
        }}
      />

      <button
        onClick={handleSkip}
        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/50 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-900/80 hover:border-amber-400/50 transition cursor-pointer"
      >
        Skip Karo <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center mb-5">
        <img
          src="/assets/hacklab-logo.png"
          alt="HackLab"
          className="h-7 object-contain opacity-90 mb-3"
        />
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/60 border border-emerald-600/40 px-3.5 py-1 text-xs font-semibold tracking-widest uppercase text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          TREE — The Living World
        </div>
      </div>

      <div className="relative z-10 max-w-xl w-full flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center"
          >
            <div className="mb-4">
              <BuddyCharacter mood={current.mood} size="xl" />
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-amber-100 leading-tight mb-3">
              {current.title}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/85 max-w-md leading-relaxed mb-4">
              {current.subtitle}
            </p>
            <button
              onClick={() => voiceEngine.speak(`${current.title} ${current.subtitle}`)}
              className="inline-flex items-center gap-1.5 text-xs text-amber-300/90 hover:text-amber-200 mb-5 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Phir se suno
            </button>
          </motion.div>
        </AnimatePresence>

        {isLast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xs mb-5"
          >
            <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-300/80 mb-1.5">
              Buddy tujhe kis naam se bulaye?
            </label>
            <input
              type="text"
              maxLength={20}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Apna naam likho..."
              className="w-full rounded-2xl bg-[#0a261a] border-2 border-emerald-600/60 px-4 py-2.5 text-center text-sm font-semibold text-amber-100 placeholder:text-emerald-400/50 focus:outline-none focus:border-amber-400"
            />
          </motion.div>
        )}

        <button
          onClick={handleNext}
          className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold text-base px-7 py-3.5 shadow-[0_5px_0_#b45309,0_12px_24px_rgba(245,158,11,0.35)] hover:brightness-105 cursor-pointer"
        >
          {isLast ? 'World Mein Enter Karo' : 'Aage Badho'}
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mt-6">
          {SLIDES.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === step ? 'w-7 bg-amber-400' : 'w-2 bg-emerald-700'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
