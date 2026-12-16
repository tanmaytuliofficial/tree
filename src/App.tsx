import { useState, useEffect } from 'react'
import { GameProvider, useGame } from '@/store/gameStore'
import { AnimeIntroAndLogin } from '@/components/AnimeIntroAndLogin'
import { LivingTreeWorld } from '@/components/LivingTreeWorld'
import { LevelPlayer } from '@/components/LevelPlayer'
import { GameHud } from '@/components/GameHud'
import { ALL_LEVELS } from '@/data/allLevels'
import { soundEngine } from '@/audio/soundEngine'
import { voiceEngine } from '@/audio/voiceEngine'
import type { GameLevel } from '@/types/game'

function TreeGameShell() {
  const { player, markIntroSeen, setPlayerName } = useGame()
  const [activeLevel, setActiveLevel] = useState<GameLevel | null>(null)

  useEffect(() => {
    soundEngine.setEnabled(player.soundEnabled)
    voiceEngine.setEnabled(player.soundEnabled)
  }, [player.soundEnabled])

  const nextLevelForActive = activeLevel
    ? ALL_LEVELS.find((l) => l.number === activeLevel.number + 1)
    : undefined

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#030f0a]">
      {!player.hasSeenIntro && (
        <AnimeIntroAndLogin
          initialName={player.playerName}
          onComplete={(name) => {
            setPlayerName(name)
            markIntroSeen()
          }}
        />
      )}

      <GameHud />

      <main className="w-full h-full">
        <LivingTreeWorld onSelectLevel={(lvl) => setActiveLevel(lvl)} />
      </main>

      {activeLevel && (
        <LevelPlayer
          key={activeLevel.id}
          level={activeLevel}
          onExit={() => setActiveLevel(null)}
          onNextLevel={
            nextLevelForActive ? () => setActiveLevel(nextLevelForActive) : undefined
          }
        />
      )}
    </div>
  )
}

export function App() {
  return (
    <GameProvider>
      <TreeGameShell />
    </GameProvider>
  )
}

export default App
