import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck, SkipForward, Sparkles, Volume2 } from 'lucide-react'
import { BuddyCharacter } from './BuddyCharacter'
import { soundEngine } from '@/audio/soundEngine'
import { voiceEngine } from '@/audio/voiceEngine'
import { supabase } from '@/lib/supabase'
import type { BuddyMood } from '@/types/game'

interface AnimeIntroAndLoginProps {
  initialName: string
  onComplete: (playerName: string) => void
}

interface AnimeScene {
  chapterTag: string
  title: string
  dialogue: string
  mood: BuddyMood
  bg: string
  effect: 'storm' | 'rain' | 'ember' | 'rise' | 'tree' | 'call'
  durationMs: number
}

const ANIME_SCENES: AnimeScene[] = [
  {
    chapterTag: 'SCENE 01 • THE BLACKOUT',
    title: 'Andheri Raat... Jab Sab Band Ho Gaya',
    dialogue:
      'Ek raat achanak poore Circuit Grove ki bijli chali gayi. Tez toofan aaya aur saare energy lamps bujh gaye!',
    mood: 'confused',
    bg: 'radial-gradient(circle at 50% 35%, rgba(30, 58, 138, 0.35), #030914 80%)',
    effect: 'storm',
    durationMs: 10000,
  },
  {
    chapterTag: 'SCENE 02 • THE STRUGGLE',
    title: 'Akela Buddy... Bina Kisi Help Ke',
    dialogue:
      'Main akela bhatak raha tha. Haath mein toota hua circuit tha, code crash ho raha tha, aur har rasta band lag raha tha...',
    mood: 'confused',
    bg: 'radial-gradient(circle at 50% 45%, rgba(127, 29, 29, 0.28), #07090f 82%)',
    effect: 'rain',
    durationMs: 10000,
  },
  {
    chapterTag: 'SCENE 03 • THE SPARK',
    title: 'Mitti Ke Neeche Ek Chhoti Si Chingari',
    dialogue:
      'Jab main bilkul haar maanne wala tha, tabhi zameen ke neeche ek chhoti si golden spark chamki — ek zinda jadd!',
    mood: 'thinking',
    bg: 'radial-gradient(circle at 50% 50%, rgba(180, 83, 9, 0.28), #05120c 80%)',
    effect: 'ember',
    durationMs: 10000,
  },
  {
    chapterTag: 'SCENE 04 • NEVER GIVE UP',
    title: 'Galti Se Seekhna Hi Asli Power Hai',
    dialogue:
      'Maine ek wire joda, phir doosra... 10 baar fail hua, par har baar ek nayi cheez seekhi! Dheere dheere roshni wapas aane lagi.',
    mood: 'teaching',
    bg: 'radial-gradient(circle at 50% 35%, rgba(217, 119, 6, 0.32), #061810 80%)',
    effect: 'rise',
    durationMs: 10000,
  },
  {
    chapterTag: 'SCENE 05 • THE AWAKENING',
    title: 'Aur Phir Jaag Utha... THE LIVING TREE!',
    dialogue:
      'Us ek chhoti si koshish se poora Ancient TREE jaag utha! Roots se leke Robotics ke aasmaan tak nayi jaan aa gayi!',
    mood: 'happy',
    bg: 'radial-gradient(circle at 50% 30%, rgba(16, 185, 129, 0.3), #04140c 82%)',
    effect: 'tree',
    durationMs: 10000,
  },
  {
    chapterTag: 'SCENE 06 • YOUR TURN',
    title: 'Ab Teri Baari Hai, Partner!',
    dialogue:
      'Main aage akela nahi ja sakta bro. HackLab se login kar aur chal mere saath — apan milke yeh poori duniya roshan karenge!',
    mood: 'celebrating',
    bg: 'radial-gradient(circle at 50% 30%, rgba(251, 191, 36, 0.28), #05170e 82%)',
    effect: 'call',
    durationMs: 10000,
  },
]

export function AnimeIntroAndLogin({ initialName, onComplete }: AnimeIntroAndLoginProps) {
  const [phase, setPhase] = useState<'splash' | 'anime' | 'login'>('splash')
  const [sceneIdx, setSceneIdx] = useState(0)
  const [loginTab, setLoginTab] = useState<'sso' | 'email'>('sso')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const scene = ANIME_SCENES[sceneIdx]

  // Check if returning from HackLab SSO callback (#access_token=...&refresh_token=...) or ?sso_user=
  useEffect(() => {
    const hashRaw = window.location.hash.replace(/^#/, '')
    const hashParams = new URLSearchParams(hashRaw)
    const accessToken = hashParams.get('access_token')
    const refreshToken = hashParams.get('refresh_token')

    if (accessToken && refreshToken) {
      window.history.replaceState({}, document.title, window.location.pathname + window.location.search)
      voiceEngine.stop()
      if (supabase) {
        void supabase.auth
          .setSession({ access_token: accessToken, refresh_token: refreshToken })
          .then(({ data }) => {
            const u = data.user
            const name =
              (u?.user_metadata?.full_name as string | undefined) ||
              u?.email?.split('@')[0] ||
              'HackLab Builder'
            onComplete(name)
          })
      } else {
        onComplete('HackLab Builder')
      }
      return
    }

    const params = new URLSearchParams(window.location.search)
    const ssoUser = params.get('sso_user') || params.get('name')
    if (ssoUser) {
      voiceEngine.stop()
      onComplete(ssoUser)
    }
  }, [onComplete])

  // Play mastered/cloned MP3 clip per anime scene (no robotic browser TTS auto-play)
  useEffect(() => {
    if (phase !== 'anime') return
    if (sceneIdx === 0) {
      voiceEngine.playClip('/audio/buddy/buddy-real-intro.mp3')
    } else if (sceneIdx === 5) {
      voiceEngine.playClip('/audio/buddy/kya-baat-hai.mp3')
    }

    const timer = setTimeout(() => {
      if (sceneIdx < ANIME_SCENES.length - 1) {
        setSceneIdx((i) => i + 1)
      } else {
        setPhase('login')
      }
    }, scene.durationMs)

    return () => {
      clearTimeout(timer)
    }
  }, [phase, sceneIdx, scene.durationMs])

  useEffect(() => {
    return () => voiceEngine.stop()
  }, [])

  const handleNextScene = () => {
    soundEngine.click()
    if (sceneIdx < ANIME_SCENES.length - 1) {
      setSceneIdx((i) => i + 1)
    } else {
      voiceEngine.stop()
      setPhase('login')
    }
  }

  const handleSkipToLogin = () => {
    soundEngine.click()
    voiceEngine.stop()
    setPhase('login')
  }

  const handleHackLabSso = () => {
    soundEngine.unlock()
    const authBase =
      (import.meta.env.VITE_HACKLAB_AUTH_URL as string | undefined) ||
      (import.meta.env.VITE_HACKLAB_SSO_URL as string | undefined)
    if (authBase) {
      const cleanBase = authBase.replace(/\/+$/, '')
      const ssoEndpoint = cleanBase.endsWith('/sso') ? cleanBase : `${cleanBase}/sso`
      const redirect = encodeURIComponent(window.location.origin)
      window.location.href = `${ssoEndpoint}?app=TREE&redirect=${redirect}`
      return
    }
    // Local / Instant HackLab SSO route fallback when VITE_HACKLAB_AUTH_URL is not set
    voiceEngine.stop()
    onComplete(initialName && initialName !== 'Explorer' ? initialName : 'HackLab Builder')
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    if (!email.trim() || !password.trim()) {
      soundEngine.wrong()
      setAuthError('Email aur password dono daalo bro!')
      return
    }

    setLoading(true)
    try {
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (error) {
          setAuthError(error.message)
          setLoading(false)
          return
        }
        const nameFromEmail = data.user?.email?.split('@')[0] || 'Explorer'
        soundEngine.unlock()
        voiceEngine.stop()
        onComplete(nameFromEmail)
        return
      }

      // Local / HackLab session fallback
      const derivedName = email.trim().split('@')[0] || 'Explorer'
      soundEngine.unlock()
      voiceEngine.stop()
      onComplete(derivedName)
    } finally {
      setLoading(false)
    }
  }

  if (phase === 'splash') {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04120c] text-[#f5f0e1] px-4 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(251, 191, 36, 0.18), rgba(16, 68, 45, 0.5) 45%, #030c08 88%)',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-10 max-w-md w-full flex flex-col items-center"
        >
          <img src="/assets/hacklab-logo.png" alt="HackLab" className="h-7 object-contain mb-4 opacity-95" />
          <BuddyCharacter mood="idle" size="xl" className="mb-4" />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/60 border border-emerald-600/40 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-300 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> TREE — The Living World
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f5e1a4] mb-2">
            Buddy Ki Kahani
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/80 mb-6">
            1 minute ka anime adventure — sound on karke dekhna bro!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                soundEngine.unlock()
                setPhase('anime')
              }}
              className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-[#e5b85b] to-[#c48d28] text-[#1b1404] font-display font-bold text-base px-8 py-3.5 shadow-[0_5px_0_#8a5e14] cursor-pointer"
            >
              Start Story <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleSkipToLogin}
              className="rounded-2xl bg-emerald-950/90 border border-emerald-700/60 px-5 py-3.5 text-xs font-bold text-emerald-200 hover:border-amber-400/50 cursor-pointer"
            >
              Direct Login
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (phase === 'login') {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04120c] text-[#f5f0e1] px-4 overflow-y-auto">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(251, 191, 36, 0.16), rgba(16, 68, 45, 0.45) 45%, #04120c 88%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-10 w-full max-w-md rounded-3xl bg-[#092116]/95 border-2 border-[#5a4228] p-6 sm:p-7 shadow-2xl space-y-5"
        >
          <div className="flex flex-col items-center text-center">
            <img src="/assets/hacklab-logo.png" alt="HackLab" className="h-6 object-contain mb-3" />
            <BuddyCharacter mood="happy" size="md" className="mb-2" />
            <h2 className="font-display text-2xl font-bold text-[#f5e1a4]">
              TREE Mein Entry Lo!
            </h2>
            <p className="text-xs text-[#a7cbb6] mt-1">
              Apna progress save karne ke liye HackLab se login karo.
            </p>
          </div>

          {/* Toggle SSO vs Email */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#05140d] p-1 border border-[#244432]">
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                setLoginTab('sso')
                setAuthError(null)
              }}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                loginTab === 'sso'
                  ? 'bg-[#d4af37] text-[#1b1404]'
                  : 'text-[#9ec4ae] hover:text-[#f5f0e1]'
              }`}
            >
              HackLab SSO
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                setLoginTab('email')
                setAuthError(null)
              }}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                loginTab === 'email'
                  ? 'bg-[#d4af37] text-[#1b1404]'
                  : 'text-[#9ec4ae] hover:text-[#f5f0e1]'
              }`}
            >
              Email & Password
            </button>
          </div>

          {loginTab === 'sso' ? (
            <div className="space-y-3">
              <button
                onClick={handleHackLabSso}
                className="game-btn w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#e5b85b] to-[#c48d28] text-[#1b1404] font-display font-bold text-sm py-3.5 shadow-[0_4px_0_#8a5e14] cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5" />
                Login with HackLab (SSO)
              </button>
              <p className="text-[11px] text-center text-[#8bb39d]">
                One-click HackLab SSO route se tera XP, Tree stage aur badges sync rahenge.
              </p>
            </div>
          ) : (
            <form onSubmit={handleEmailLogin} className="space-y-3">
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8bb39d] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-[#05140d] border border-[#3a5e49] pl-10 pr-3 py-2.5 text-sm text-[#f5f0e1] placeholder:text-[#5d8570] focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8bb39d] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-[#05140d] border border-[#3a5e49] pl-10 pr-3 py-2.5 text-sm text-[#f5f0e1] placeholder:text-[#5d8570] focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              {authError && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-400/50 px-3 py-2 text-xs text-rose-200">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="game-btn w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#e5b85b] to-[#c48d28] text-[#1b1404] font-display font-bold text-sm py-3.5 shadow-[0_4px_0_#8a5e14] cursor-pointer disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4" />
                {loading ? 'Logging in...' : 'Login & Enter TREE'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#030914] text-[#f5f0e1] overflow-hidden select-none">
      {/* Dynamic Anime Scene Backdrop */}
      <div className="absolute inset-0 transition-all duration-1000" style={{ background: scene.bg }} />

      {/* Anime Letterbox Cinematic Bars */}
      <div className="relative z-20 w-full bg-black/85 px-4 sm:px-8 py-3 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <img src="/assets/hacklab-logo.png" alt="HackLab" className="h-5 object-contain opacity-90" />
          <span className="text-[11px] font-mono tracking-widest text-amber-300/90 uppercase">
            {scene.chapterTag}
          </span>
        </div>

        <button
          onClick={handleSkipToLogin}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-white/20 cursor-pointer"
        >
          Skip Story <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Anime Speed-Lines / Rain / Ember FX */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {(scene.effect === 'storm' || scene.effect === 'rain') &&
          Array.from({ length: 14 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-16 bg-sky-300/25 rotate-12"
              style={{ left: `${(i * 7.5) % 100}%`, top: -60 }}
              animate={{ y: ['0vh', '115vh'] }}
              transition={{ duration: 0.9 + (i % 4) * 0.2, repeat: Infinity, ease: 'linear', delay: i * 0.08 }}
            />
          ))}

        {(scene.effect === 'ember' || scene.effect === 'rise' || scene.effect === 'tree' || scene.effect === 'call') &&
          Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-amber-300/70 blur-[1px]"
              style={{ left: `${10 + i * 7.5}%`, bottom: -10 }}
              animate={{ y: [0, -520], opacity: [0, 1, 0] }}
              transition={{ duration: 3.2 + (i % 3), repeat: Infinity, delay: i * 0.25 }}
            />
          ))}
      </div>

      {/* Center Anime Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center max-w-2xl w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={sceneIdx}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -12 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center"
          >
            <div className="mb-4 relative">
              <BuddyCharacter mood={scene.mood} size="xl" />
              {scene.effect === 'ember' && (
                <motion.div
                  animate={{ scale: [0.9, 1.3, 0.9], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute -bottom-1 right-2 w-6 h-6 rounded-full bg-amber-400 shadow-[0_0_24px_#fbbf24] flex items-center justify-center"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1b1404]" />
                </motion.div>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#f5e1a4] mb-3 leading-tight">
              {scene.title}
            </h1>

            <div className="rounded-2xl bg-black/55 border border-white/15 px-5 py-4 backdrop-blur-sm max-w-xl">
              <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed">
                “{scene.dialogue}”
              </p>
              <button
                onClick={() => voiceEngine.speak(`${scene.title}. ${scene.dialogue}`)}
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Phir se suno
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Anime Letterbox Progress + Next */}
      <div className="relative z-20 w-full bg-black/85 px-4 sm:px-8 py-3.5 border-t border-white/10 flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center gap-1.5 max-w-md">
          {ANIME_SCENES.map((s, idx) => (
            <div key={s.chapterTag} className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
              {idx < sceneIdx ? (
                <div className="w-full h-full bg-amber-400" />
              ) : idx === sceneIdx ? (
                <motion.div
                  key={`bar-${sceneIdx}`}
                  className="h-full bg-amber-400"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: s.durationMs / 1000, ease: 'linear' }}
                />
              ) : null}
            </div>
          ))}
        </div>

        <button
          onClick={handleNextScene}
          className="game-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs sm:text-sm px-5 py-2.5 cursor-pointer"
        >
          {sceneIdx < ANIME_SCENES.length - 1 ? 'Aage' : 'Login Karo'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
