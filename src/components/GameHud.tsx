import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  Crown,
  Flame,
  Heart,
  Music,
  RotateCcw,
  Sprout,
  Unlock,
  User,
  Volume2,
  VolumeX,
  X,
  Zap,
  CheckCircle2,
} from 'lucide-react'
import { useGame } from '@/store/gameStore'
import { ACHIEVEMENTS, DAILY_QUESTS, ALL_LEVELS } from '@/data/allLevels'
import { soundEngine } from '@/audio/soundEngine'
import { voiceEngine } from '@/audio/voiceEngine'
import { CreatorModeModal } from './CreatorModeModal'

export function GameHud() {
  const {
    player,
    treeGrowthStage,
    playerRankTitle,
    toggleSound,
    toggleAmbience,
    toggleExplorerUnlockAll,
    setPlayerName,
    resetProgress,
  } = useGame()

  const [showProfile, setShowProfile] = useState(false)
  const [showCreator, setShowCreator] = useState(false)
  const [editingName, setEditingName] = useState(player.playerName)

  const handleToggleSound = () => {
    const next = !player.soundEnabled
    soundEngine.setEnabled(next)
    voiceEngine.setEnabled(next)
    toggleSound()
    if (next) soundEngine.click()
  }

  const handleToggleAmbience = () => {
    soundEngine.click()
    if (!player.ambienceEnabled) {
      soundEngine.startAmbience()
    } else {
      soundEngine.stopAmbience()
    }
    toggleAmbience()
  }

  return (
    <>
      {/* Minimal Fantasy Game HUD */}
      <header className="fixed top-3 left-3 right-3 sm:top-4 sm:left-5 sm:right-5 z-30 flex items-center justify-between gap-2 pointer-events-none">
        {/* Left: Unified Explorer Crest (Profile + XP + Seeds + Streak + Hearts) */}
        <button
          onClick={() => {
            soundEngine.click()
            setEditingName(player.playerName)
            setShowProfile(true)
          }}
          className="pointer-events-auto flex items-center gap-3 rounded-full bg-[#0b1f15]/90 border border-[#5a4228]/80 pl-2 pr-4 py-1.5 shadow-2xl hover:border-[#d4af37]/80 transition cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#d4af37] to-[#8a5e14] text-[#1b1404] flex items-center justify-center shadow">
            <User className="w-4 h-4" />
          </span>
          <div className="flex items-center gap-3 text-xs font-mono font-bold">
            <span className="hidden sm:inline font-display text-sm text-[#f5f0e1] font-semibold">
              {player.playerName}
            </span>
            <span className="inline-flex items-center gap-1 text-[#f5c451]" title="XP">
              <Zap className="w-3.5 h-3.5" /> {player.xp}
            </span>
            <span className="inline-flex items-center gap-1 text-[#7dd3a8]" title="Seeds">
              <Sprout className="w-3.5 h-3.5" /> {player.seeds}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[#f29b54]" title="Streak">
              <Flame className="w-3.5 h-3.5" /> {player.streakDays}d
            </span>
            <span className="inline-flex items-center gap-1 text-[#f08080]" title="Hearts">
              <Heart className="w-3.5 h-3.5 fill-current" /> {player.hearts}
            </span>
          </div>
        </button>

        {/* Right: Minimal Sound, Ambience & Creator Mode Medallions */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => {
              soundEngine.click()
              setShowCreator(true)
            }}
            title="Creator Mode — The Forest"
            className="w-9 h-9 rounded-full bg-[#0b1f15]/90 border border-[#5a4228]/80 flex items-center justify-center text-[#f5c451] hover:border-[#d4af37] cursor-pointer shadow-xl"
          >
            <Crown className="w-4 h-4" />
          </button>

          <button
            onClick={handleToggleAmbience}
            title={player.ambienceEnabled ? 'Mute Forest Ambience' : 'Play Forest Ambience'}
            className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer shadow-xl ${
              player.ambienceEnabled
                ? 'bg-[#194a31]/90 border-[#6ee7b7]/60 text-[#a7f3d0]'
                : 'bg-[#0b1f15]/90 border-[#3a5e49]/70 text-[#88b099]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            onClick={handleToggleSound}
            title={player.soundEnabled ? 'Mute Sound' : 'Enable Sound'}
            className="w-9 h-9 rounded-full bg-[#0b1f15]/90 border border-[#3a5e49]/70 flex items-center justify-center text-[#f5f0e1] hover:border-[#d4af37] cursor-pointer shadow-xl"
          >
            {player.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#f08080]" />}
          </button>
        </div>
      </header>

      {/* Explorer Journal Modal (Profile, Quests, Badges & Settings) */}
      <AnimatePresence>
        {showProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 12 }}
              className="w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0a2116] border-2 border-[#5a4228] p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#f5e1a4]">
                    {player.playerName}
                  </h2>
                  <p className="text-xs text-[#9ec4ae]">
                    {playerRankTitle} • Living Tree Stage {treeGrowthStage}/6
                  </p>
                </div>
                <button
                  onClick={() => setShowProfile(false)}
                  className="p-2 rounded-xl bg-[#06160e] text-[#9ec4ae] hover:text-[#f5c451] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={20}
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="flex-1 rounded-xl bg-[#06160e] border border-[#3a5e49] px-3 py-2 text-sm text-[#f5f0e1] focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  onClick={() => {
                    soundEngine.click()
                    setPlayerName(editingName)
                  }}
                  className="rounded-xl bg-[#d4af37] text-[#1b1404] font-bold text-xs px-4 py-2 cursor-pointer"
                >
                  Save Name
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-[#06160e] border border-[#244432] p-3">
                  <div className="font-mono text-lg font-bold text-[#f5c451]">{player.xp}</div>
                  <div className="text-[11px] text-[#9ec4ae]">Total XP</div>
                </div>
                <div className="rounded-2xl bg-[#06160e] border border-[#244432] p-3">
                  <div className="font-mono text-lg font-bold text-[#7dd3a8]">
                    {player.completedLevels.length}/{ALL_LEVELS.length}
                  </div>
                  <div className="text-[11px] text-[#9ec4ae]">Levels</div>
                </div>
                <div className="rounded-2xl bg-[#06160e] border border-[#244432] p-3">
                  <div className="font-mono text-lg font-bold text-[#f5e1a4]">{player.fruits.length}</div>
                  <div className="text-[11px] text-[#9ec4ae]">Tree Fruits</div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-sm text-[#f5e1a4] mb-2">Daily Quests</h3>
                <div className="space-y-2">
                  {DAILY_QUESTS.map((q) => {
                    const done = player.completedQuests.includes(q.id)
                    const count = Math.min(q.target, player.dailyQuestProgress[q.id] ?? 0)
                    return (
                      <div
                        key={q.id}
                        className="flex items-center justify-between rounded-xl bg-[#06160e] border border-[#244432] px-3.5 py-2.5"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#f5f0e1] flex items-center gap-1.5">
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#7dd3a8]" />}
                            {q.title}
                          </div>
                          <div className="text-[11px] text-[#9ec4ae]">{q.description}</div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#f5c451]">
                          {count}/{q.target}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-sm text-[#f5e1a4] mb-2">
                  Badges ({player.unlockedBadges.length}/{ACHIEVEMENTS.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ACHIEVEMENTS.map((a) => {
                    const unlocked = player.unlockedBadges.includes(a.id)
                    return (
                      <div
                        key={a.id}
                        className={`rounded-xl border px-3 py-2.5 flex items-start gap-2.5 ${
                          unlocked
                            ? 'bg-[#d4af37]/10 border-[#d4af37]/50 text-[#f5e1a4]'
                            : 'bg-[#06160e] border-[#1d3829] text-[#6d947e]'
                        }`}
                      >
                        <Award
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            unlocked ? 'text-[#f5c451]' : 'text-[#2c523d]'
                          }`}
                        />
                        <div>
                          <div className="text-xs font-bold">{a.title}</div>
                          <div className="text-[10px] leading-snug opacity-80">{a.description}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[#244432] flex flex-wrap justify-between items-center gap-2">
                <button
                  onClick={() => {
                    soundEngine.click()
                    toggleExplorerUnlockAll()
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                    player.explorerUnlockAll
                      ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#f5e1a4]'
                      : 'bg-[#06160e] border-[#3a5e49] text-[#d4e7dc]'
                  }`}
                >
                  <Unlock className="w-3.5 h-3.5" />
                  {player.explorerUnlockAll ? 'All 100 Levels Unlocked' : 'Unlock All 100 Levels (Preview)'}
                </button>
                <button
                  onClick={() => {
                    soundEngine.click()
                    resetProgress()
                    setShowProfile(false)
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#f08080] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Save
                </button>
                <button
                  onClick={() => setShowProfile(false)}
                  className="rounded-xl bg-[#1f5c3c] text-[#f5f0e1] text-xs font-bold px-4 py-2 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCreator && <CreatorModeModal onClose={() => setShowCreator(false)} />}
      </AnimatePresence>
    </>
  )
}
