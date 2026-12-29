import { useEffect } from 'react'
import { useInteractionStore } from '../../game/interaction/store'
import { useQuestStore } from '../../game/quest/store'
import { useGameStore } from '../../game/store'

export function PauseControls() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.code !== 'Escape') return
      const game = useGameStore.getState()
      const interaction = useInteractionStore.getState()
      const quest = useQuestStore.getState()

      if (interaction.inspection || interaction.dialogue || interaction.puzzle) {
        interaction.closeInspection()
        interaction.closeDialogue()
        interaction.closePuzzle()
        return
      }
      if (quest.journalOpen) {
        quest.closeJournal()
        if (game.phase === 'paused') game.setPausePanel('root')
        return
      }
      if (game.phase === 'paused') {
        if (game.pausePanel !== 'root') {
          game.setPausePanel('root')
          game.closeSettings()
          return
        }
        game.resumeGame()
        return
      }
      if (game.phase === 'playing') game.pauseGame()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return null
}
