import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  Sparkles,
  Sprout,
  Volume2,
  Zap,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'
import type {
  ArrangeSequenceActivity,
  BuddyMood,
  GameLevel,
  LevelActivity,
  MatchPairActivity,
  MultipleChoiceActivity,
} from '@/types/game'
import { BuddyCharacter } from './BuddyCharacter'
import { InteractiveDemos } from './InteractiveDemos'
import { VirtualBreadboard } from './simulators/VirtualBreadboard'
import { Esp32MonacoLab } from './simulators/Esp32MonacoLab'
import { CodeSandboxLab } from './simulators/CodeSandboxLab'
import { AiLabSimulator } from './simulators/AiLabSimulator'
import { RoboticsSimulator } from './simulators/RoboticsSimulator'
import { useGame } from '@/store/gameStore'
import { soundEngine } from '@/audio/soundEngine'
import { voiceEngine } from '@/audio/voiceEngine'

interface LevelPlayerProps {
  level: GameLevel
  onExit: () => void
  onNextLevel?: () => void
}

type Stage = 'story' | 'demo' | 'activity' | 'challenge' | 'celebration'

export function LevelPlayer({ level, onExit, onNextLevel }: LevelPlayerProps) {
  const { player, loseHeart, completeLevel } = useGame()

  const [stage, setStage] = useState<Stage>('story')
  const [storyIdx, setStoryIdx] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [buddyMood, setBuddyMood] = useState<BuddyMood>(level.storyIntro[0]?.mood ?? 'idle')
  const [buddyLine, setBuddyLine] = useState<string>(level.storyIntro[0]?.text ?? '')

  // Buddy speaks aloud every time buddyLine changes!
  useEffect(() => {
    if (buddyLine) {
      voiceEngine.speak(buddyLine)
    }
  }, [buddyLine])

  useEffect(() => {
    return () => voiceEngine.stop()
  }, [])

  const stageOrder: Stage[] = useMemo(() => {
    const list: Stage[] = ['story']
    if (level.demo) list.push('demo')
    list.push('activity', 'challenge', 'celebration')
    return list
  }, [level.demo])

  const progressPct = Math.round(((stageOrder.indexOf(stage) + 1) / stageOrder.length) * 100)

  const advanceStory = () => {
    soundEngine.click()
    if (storyIdx < level.storyIntro.length - 1) {
      const next = storyIdx + 1
      setStoryIdx(next)
      setBuddyMood(level.storyIntro[next].mood)
      setBuddyLine(level.storyIntro[next].text)
    } else {
      if (level.demo) {
        setStage('demo')
        setBuddyMood('teaching')
        setBuddyLine(level.demo.caption)
      } else {
        setStage('activity')
        setBuddyMood('thinking')
        setBuddyLine('Chalo ab yeh chhoti si activity try karo — main yahin hoon!')
      }
    }
  }

  const finishLevel = () => {
    const stars = mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1
    completeLevel({
      levelId: level.id,
      xpEarned: level.xpReward,
      seedsEarned: level.seedReward,
      stars,
      fruitReward: level.fruitReward,
      badgeReward: level.badgeReward,
    })
    setStage('celebration')
    setBuddyMood('celebrating')
    setBuddyLine(level.celebrationText)
    soundEngine.complete()
    voiceEngine.playClip('/audio/buddy/kya-baat-hai.mp3', level.celebrationText)
    try {
      void confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#fbbf24', '#34d399', '#60a5fa', '#fef08a'],
      })
    } catch {
      // Ignore confetti errors in headless envs
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#05160e] text-[#f5f0e1] overflow-y-auto">
      {/* Top Adventure Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#071f14]/95 border-b border-emerald-800/70 backdrop-blur-md">
        <button
          onClick={() => {
            soundEngine.click()
            onExit()
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-950 border border-emerald-700/60 px-3 py-1.5 text-xs font-bold text-emerald-100 hover:border-amber-400/60 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-300" />
          Map
        </button>

        {/* Progress Bar */}
        <div className="flex-1 max-w-md">
          <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-200/80 mb-1">
            <span>
              Lv.{level.number}: {level.title}
            </span>
            <span className="capitalize text-amber-300">{stage}</span>
          </div>
          <div className="h-2.5 rounded-full bg-emerald-950 border border-emerald-800 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-400 to-amber-400"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>

        {/* Hearts */}
        <div className="flex items-center gap-1 rounded-xl bg-emerald-950 border border-emerald-700/60 px-3 py-1.5">
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          <span className="font-mono text-xs font-bold text-rose-200">{player.hearts}</span>
        </div>
      </header>

      {/* Main Stage Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col justify-between gap-5">
        {/* Learning Objective Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/60 border border-emerald-600/40 px-3 py-1 text-xs font-semibold text-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Goal: {level.learningObjective}
          </span>
          <span className="text-xs font-mono text-amber-300/90">+{level.xpReward} XP</span>
        </div>

        {/* Stage Content */}
        <AnimatePresence mode="wait">
          {stage === 'story' && (
            <motion.div
              key={`story-${storyIdx}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="my-auto flex flex-col items-center text-center py-6"
            >
              <BuddyCharacter mood={buddyMood} size="xl" className="mb-4" />
              <div className="max-w-xl rounded-3xl bg-[#0a261a] border-2 border-emerald-600/60 p-6 shadow-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                  Buddy • Story Chapter {level.number}
                </div>
                <p className="font-display text-lg sm:text-2xl text-amber-50 leading-snug">
                  “{buddyLine}”
                </p>
                <button
                  onClick={() => voiceEngine.speak(buddyLine)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber-300/90 hover:text-amber-200 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Phir se suno
                </button>
              </div>
              <button
                onClick={advanceStory}
                className="game-btn mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-7 py-3.5 shadow-[0_5px_0_#b45309] cursor-pointer"
              >
                {storyIdx < level.storyIntro.length - 1 ? 'Aage' : level.demo ? 'Demo Dekho' : 'Activity Shuru Karo'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {stage === 'demo' && level.demo && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 my-auto"
            >
              <BuddyDialogueStrip mood={buddyMood} text={buddyLine} />
              <InteractiveDemos demo={level.demo} />
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    soundEngine.click()
                    setStage('activity')
                    setBuddyMood('thinking')
                    setBuddyLine('Now let’s put that into practice!')
                  }}
                  className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-6 py-3 shadow-[0_4px_0_#b45309] cursor-pointer"
                >
                  Continue to Activity <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'activity' && (
            <motion.div
              key="activity"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 my-auto"
            >
              <BuddyDialogueStrip mood={buddyMood} text={buddyLine} />
              <ActivityRunner
                activity={level.activity}
                onFeedback={(ok, msg) => {
                  setBuddyMood(ok ? 'happy' : 'confused')
                  setBuddyLine(msg)
                }}
                onComplete={() => {
                  setStage('challenge')
                  setBuddyMood('teaching')
                  setBuddyLine('Kya baat hai! Ab Level Challenge ki baari — dikha de apna jalwa!')
                }}
              />
            </motion.div>
          )}

          {stage === 'challenge' && (
            <motion.div
              key="challenge"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 my-auto"
            >
              <BuddyDialogueStrip mood={buddyMood} text={buddyLine} />
              <ActivityRunner
                activity={level.challenge}
                isChallenge
                onMistake={() => {
                  setMistakes((m) => m + 1)
                  loseHeart()
                }}
                onFeedback={(ok, msg) => {
                  setBuddyMood(ok ? 'happy' : 'confused')
                  setBuddyLine(msg)
                }}
                onComplete={finishLevel}
              />
            </motion.div>
          )}

          {stage === 'celebration' && (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="my-auto flex flex-col items-center text-center py-2"
            >
              <BuddyCharacter mood="celebrating" size="lg" className="mb-2" />
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-amber-300 mb-1.5">
                Level {level.number} Complete!
              </h2>
              <p className="text-xs sm:text-base text-emerald-100 max-w-lg mb-4">
                {level.celebrationText}
              </p>

              {/* Rewards Earned */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
                <div className="flex items-center gap-2 rounded-2xl bg-[#0a261a] border border-amber-400/50 px-4 py-2.5 text-sm font-bold text-amber-200">
                  <Zap className="w-4 h-4 text-amber-400" /> +{level.xpReward} XP
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-[#0a261a] border border-emerald-400/50 px-4 py-2.5 text-sm font-bold text-emerald-200">
                  <Sprout className="w-4 h-4 text-emerald-400" /> +{level.seedReward} Seeds
                </div>
                {level.fruitReward && (
                  <div className="flex items-center gap-2 rounded-2xl bg-amber-500/20 border border-amber-300 px-4 py-2.5 text-sm font-bold text-amber-200">
                    <Sparkles className="w-4 h-4 text-amber-300" /> {level.fruitReward}
                  </div>
                )}
                {level.badgeReward && (
                  <div className="flex items-center gap-2 rounded-2xl bg-sky-500/20 border border-sky-400/60 px-4 py-2.5 text-sm font-bold text-sky-200">
                    <Award className="w-4 h-4 text-sky-300" /> New Badge!
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[#0a261a]/90 border border-emerald-700/60 px-5 py-3 text-xs text-emerald-200/90 max-w-md mb-6">
                {level.nextTeaser}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    soundEngine.click()
                    voiceEngine.stop()
                    onExit()
                  }}
                  className="game-btn rounded-2xl bg-emerald-900 border border-emerald-600/60 text-emerald-100 font-display font-bold px-5 py-3 cursor-pointer"
                >
                  Tree Pe Wapas
                </button>
                {onNextLevel && (
                  <button
                    onClick={() => {
                      soundEngine.unlock()
                      onNextLevel()
                    }}
                    className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-6 py-3 shadow-[0_4px_0_#b45309] cursor-pointer"
                  >
                    Agla Level <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

function BuddyDialogueStrip({ mood, text }: { mood: BuddyMood; text: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#0a261a] border border-emerald-700/60 px-4 py-2.5">
      <div className="flex items-center gap-3">
        <BuddyCharacter mood={mood} size="sm" className="shrink-0" />
        <p className="text-xs sm:text-sm text-emerald-50 font-medium leading-snug">{text}</p>
      </div>
      <button
        onClick={() => voiceEngine.speak(text)}
        title="Phir se suno"
        className="shrink-0 p-2 rounded-xl bg-emerald-950 border border-emerald-700/60 text-amber-300 hover:border-amber-400 cursor-pointer"
      >
        <Volume2 className="w-4 h-4" />
      </button>
    </div>
  )
}

function ActivityRunner({
  activity,
  isChallenge = false,
  onMistake,
  onFeedback,
  onComplete,
}: {
  activity: LevelActivity
  isChallenge?: boolean
  onMistake?: () => void
  onFeedback: (ok: boolean, msg: string) => void
  onComplete: () => void
}) {
  if (
    activity.type === 'multiple_choice' ||
    activity.type === 'predict_output' ||
    activity.type === 'find_mistake'
  ) {
    return (
      <MultipleChoiceRunner
        activity={activity}
        isChallenge={isChallenge}
        onMistake={onMistake}
        onFeedback={onFeedback}
        onComplete={onComplete}
      />
    )
  }

  if (activity.type === 'match_component') {
    return (
      <MatchRunner
        activity={activity}
        onFeedback={onFeedback}
        onComplete={onComplete}
      />
    )
  }

  if (activity.type === 'arrange_sequence' || activity.type === 'drag_drop') {
    return (
      <SequenceRunner
        activity={activity}
        onMistake={onMistake}
        onFeedback={onFeedback}
        onComplete={onComplete}
      />
    )
  }

  if (activity.type === 'circuit_breadboard' || activity.type === 'practical_project') {
    return (
      <div className="space-y-3">
        <div className="font-display font-bold text-base sm:text-lg text-amber-100">
          {activity.prompt}
        </div>
        <VirtualBreadboard
          requireEsp32={activity.requireEsp32}
          goalDescription={activity.goalDescription}
          onSolved={() => {
            onFeedback(true, activity.buddySuccess)
            setTimeout(onComplete, 900)
          }}
        />
      </div>
    )
  }

  if (activity.type === 'code_completion' || activity.type === 'debugging') {
    return (
      <div className="space-y-3">
        <div className="font-display font-bold text-base sm:text-lg text-amber-100">
          {activity.prompt}
        </div>
        <Esp32MonacoLab
          starterCode={activity.starterCode}
          expectedMode={activity.expectedMode}
          hint={activity.hint}
          onSolved={() => {
            onFeedback(true, activity.buddySuccess)
            setTimeout(onComplete, 1100)
          }}
        />
      </div>
    )
  }

  if (activity.type === 'code_sandbox') {
    return (
      <div className="space-y-3">
        <div className="font-display font-bold text-base sm:text-lg text-amber-100">
          {activity.prompt}
        </div>
        <CodeSandboxLab
          language={activity.language}
          starterCode={activity.starterCode}
          requiredPattern={activity.requiredPattern}
          expectedOutputHint={activity.expectedOutputHint}
          onSolved={() => {
            onFeedback(true, activity.buddySuccess)
            setTimeout(onComplete, 1000)
          }}
        />
      </div>
    )
  }

  if (activity.type === 'ai_lab') {
    return (
      <div className="space-y-3">
        <div className="font-display font-bold text-base sm:text-lg text-amber-100">
          {activity.prompt}
        </div>
        <AiLabSimulator
          mode={activity.mode}
          goalText={activity.goalText}
          onSolved={() => {
            onFeedback(true, activity.buddySuccess)
            setTimeout(onComplete, 900)
          }}
        />
      </div>
    )
  }

  if (activity.type === 'robotics_lab') {
    return (
      <div className="space-y-3">
        <div className="font-display font-bold text-base sm:text-lg text-amber-100">
          {activity.prompt}
        </div>
        <RoboticsSimulator
          mode={activity.mode}
          goalText={activity.goalText}
          onSolved={() => {
            onFeedback(true, activity.buddySuccess)
            setTimeout(onComplete, 1000)
          }}
        />
      </div>
    )
  }

  return null
}

function MultipleChoiceRunner({
  activity,
  isChallenge,
  onMistake,
  onFeedback,
  onComplete,
}: {
  activity: MultipleChoiceActivity
  isChallenge: boolean
  onMistake?: () => void
  onFeedback: (ok: boolean, msg: string) => void
  onComplete: () => void
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)

  const choose = (opt: MultipleChoiceActivity['options'][number]) => {
    if (solved) return
    setSelectedId(opt.id)
    if (opt.isCorrect) {
      soundEngine.correct()
      setSolved(true)
      onFeedback(true, opt.buddyFeedback)
    } else {
      soundEngine.wrong()
      if (isChallenge) onMistake?.()
      onFeedback(false, opt.buddyFeedback)
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-6 space-y-4">
      <h3 className="font-display font-bold text-base sm:text-lg text-amber-100">
        {activity.prompt}
      </h3>

      {activity.codeSnippet && (
        <pre className="rounded-xl bg-[#04140d] border border-emerald-800/80 p-3.5 font-mono text-xs sm:text-sm text-cyan-200 overflow-x-auto">
          {activity.codeSnippet}
        </pre>
      )}

      <div className="space-y-2.5">
        {activity.options.map((opt) => {
          const isPicked = selectedId === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => choose(opt)}
              className={`w-full text-left rounded-xl px-4 py-3.5 text-sm font-medium border-2 transition cursor-pointer flex items-center justify-between gap-3 ${
                isPicked && opt.isCorrect
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                  : isPicked && !opt.isCorrect
                    ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                    : 'bg-[#0b291b] border-emerald-700/60 text-emerald-50 hover:border-amber-400/60'
              }`}
            >
              <span>{opt.label}</span>
              {isPicked && opt.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            </button>
          )
        })}
      </div>

      {solved && (
        <div className="flex justify-end pt-1">
          <button
            onClick={() => {
              soundEngine.click()
              onComplete()
            }}
            className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-6 py-3 shadow-[0_4px_0_#b45309] cursor-pointer"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

function MatchRunner({
  activity,
  onFeedback,
  onComplete,
}: {
  activity: MatchPairActivity
  onFeedback: (ok: boolean, msg: string) => void
  onComplete: () => void
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [matchedIds, setMatchedIds] = useState<string[]>([])

  const shuffledRight = useMemo(
    () => [...activity.pairs].sort((a, b) => a.right.localeCompare(b.right)),
    [activity.pairs]
  )

  const handleRightClick = (pairId: string) => {
    if (!selectedLeft || matchedIds.includes(pairId)) return
    if (selectedLeft === pairId) {
      soundEngine.correct()
      const next = [...matchedIds, pairId]
      setMatchedIds(next)
      setSelectedLeft(null)
      if (next.length === activity.pairs.length) {
        onFeedback(true, activity.buddySuccess)
      }
    } else {
      soundEngine.wrong()
      setSelectedLeft(null)
      onFeedback(false, 'Not quite a match! Try pairing the component with what it actually does.')
    }
  }

  const allMatched = matchedIds.length === activity.pairs.length

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-6 space-y-4">
      <h3 className="font-display font-bold text-base sm:text-lg text-amber-100">
        {activity.prompt}
      </h3>
      <p className="text-xs text-emerald-300/80">Tap a component on the left, then tap its superpower on the right.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          {activity.pairs.map((p) => {
            const done = matchedIds.includes(p.id)
            const active = selectedLeft === p.id
            return (
              <button
                key={p.id}
                disabled={done}
                onClick={() => {
                  soundEngine.click()
                  setSelectedLeft(p.id)
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold border-2 transition cursor-pointer ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 opacity-75'
                    : active
                      ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                      : 'bg-[#0b291b] border-emerald-700/60 text-emerald-50 hover:border-amber-400/50'
                }`}
              >
                {p.left}
              </button>
            )
          })}
        </div>

        <div className="space-y-2">
          {shuffledRight.map((p) => {
            const done = matchedIds.includes(p.id)
            return (
              <button
                key={p.id}
                disabled={done}
                onClick={() => handleRightClick(p.id)}
                className={`w-full rounded-xl px-4 py-3 text-left text-xs sm:text-sm font-medium border-2 transition cursor-pointer ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 opacity-75'
                    : 'bg-[#0b291b] border-emerald-700/60 text-emerald-100 hover:border-amber-400/50'
                }`}
              >
                {p.right}
              </button>
            )
          })}
        </div>
      </div>

      {allMatched && (
        <div className="flex justify-end">
          <button
            onClick={() => {
              soundEngine.click()
              onComplete()
            }}
            className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-6 py-3 shadow-[0_4px_0_#b45309] cursor-pointer"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

function SequenceRunner({
  activity,
  onMistake,
  onFeedback,
  onComplete,
}: {
  activity: ArrangeSequenceActivity
  onMistake?: () => void
  onFeedback: (ok: boolean, msg: string) => void
  onComplete: () => void
}) {
  // Start intentionally scrambled
  const [items, setItems] = useState(() => {
    const arr = [...activity.items]
    return arr.length >= 2 ? [arr[1], arr[0], ...arr.slice(2)] : arr
  })
  const [solved, setSolved] = useState(false)

  const move = (idx: number, dir: -1 | 1) => {
    if (solved) return
    const target = idx + dir
    if (target < 0 || target >= items.length) return
    soundEngine.click()
    const next = [...items]
    const tmp = next[idx]
    next[idx] = next[target]
    next[target] = tmp
    setItems(next)
  }

  const checkOrder = () => {
    const isCorrect = items.every((item, idx) => item.correctOrder === idx + 1)
    if (isCorrect) {
      soundEngine.correct()
      setSolved(true)
      onFeedback(true, activity.buddySuccess)
    } else {
      soundEngine.wrong()
      onMistake?.()
      onFeedback(false, activity.buddyHint)
    }
  }

  return (
    <div className="rounded-2xl bg-[#071f14] border-2 border-emerald-700/60 p-4 sm:p-6 space-y-4">
      <h3 className="font-display font-bold text-base sm:text-lg text-amber-100">
        {activity.prompt}
      </h3>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-xl bg-[#0b291b] border border-emerald-700/60 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-50"
          >
            <span>{item.label}</span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => move(idx, -1)}
                disabled={idx === 0 || solved}
                className="p-1.5 rounded-lg bg-emerald-950 border border-emerald-700/60 disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => move(idx, 1)}
                disabled={idx === items.length - 1 || solved}
                className="p-1.5 rounded-lg bg-emerald-950 border border-emerald-700/60 disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        {!solved ? (
          <button
            onClick={checkOrder}
            className="game-btn rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 text-[#1b1404] font-display font-bold px-6 py-3 shadow-[0_4px_0_#b45309] cursor-pointer"
          >
            Check Sequence
          </button>
        ) : (
          <button
            onClick={() => {
              soundEngine.click()
              onComplete()
            }}
            className="game-btn inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 text-[#04140d] font-display font-bold px-6 py-3 shadow-[0_4px_0_#047857] cursor-pointer"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
