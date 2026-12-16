import { useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, Lock, Plus, Sparkles, X } from 'lucide-react'
import { useGame } from '@/store/gameStore'
import { soundEngine } from '@/audio/soundEngine'
import type { ForestProject } from '@/types/game'

export function CreatorModeModal({ onClose }: { onClose: () => void }) {
  const { player, publishForestProject } = useGame()
  const unlocked = player.creatorModeUnlocked || player.explorerUnlockAll

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<ForestProject['category']>('Circuit')
  const [description, setDescription] = useState('')

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    soundEngine.reward()
    publishForestProject({ title: title.trim(), category, description: description.trim() })
    setTitle('')
    setDescription('')
  }

  return (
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
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#082217] border-2 border-amber-400/60 p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Crown className="w-4 h-4" /> Creator Mode — The Forest
            </div>
            <h2 className="font-display text-2xl font-bold text-amber-100">
              Build & Publish in The Forest
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-emerald-950 text-emerald-200 hover:text-amber-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <div className="rounded-2xl bg-[#05160e] border border-emerald-700/60 p-5 text-center space-y-2">
            <Lock className="w-8 h-8 text-amber-300 mx-auto" />
            <div className="font-display font-bold text-base text-amber-100">
              Complete Level 100 (or enable Explorer Unlock All in Profile) to Publish!
            </div>
            <p className="text-xs text-emerald-200/80">
              Once you become a TREE Master, Creator Mode unlocks so you can build your own electronics, code, AI, and robotics projects and share them in The Forest!
            </p>
          </div>
        ) : (
          <form onSubmit={handlePublish} className="rounded-2xl bg-[#05160e] border border-emerald-700/60 p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Project Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="sm:col-span-2 rounded-xl bg-[#082217] border border-emerald-700/70 px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ForestProject['category'])}
                className="rounded-xl bg-[#082217] border border-emerald-700/70 px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
              >
                <option value="Circuit">Circuit</option>
                <option value="Code">Code</option>
                <option value="AI">AI</option>
                <option value="Robotics">Robotics</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Describe what your creation does..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl bg-[#082217] border border-emerald-700/70 px-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="game-btn inline-flex items-center gap-1.5 rounded-xl bg-amber-400 text-[#1b1404] font-display font-bold text-xs px-4 py-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Publish to The Forest (+50 XP)
            </button>
          </form>
        )}

        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-sm text-amber-200 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Published Forest Creations
          </h3>
          {player.publishedProjects.map((proj) => (
            <div
              key={proj.id}
              className="rounded-2xl bg-[#05160e] border border-emerald-800/80 p-3.5 flex items-start justify-between gap-3"
            >
              <div>
                <div className="font-display font-bold text-sm text-amber-100">{proj.title}</div>
                <p className="text-xs text-emerald-200/80 mt-0.5">{proj.description}</p>
                <div className="text-[10px] text-emerald-400/75 mt-1">
                  By {proj.author} • {proj.createdAt}
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-900/70 border border-emerald-600/50 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                {proj.category}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
