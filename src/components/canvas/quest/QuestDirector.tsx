import { useEffect } from 'react'
import { startQuestDirector } from '../../../game/quest/director'
import { useQuestStore } from '../../../game/quest/store'

export function QuestDirector() {
  useEffect(() => startQuestDirector(), [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat) return
      if (event.code === 'KeyJ') useQuestStore.getState().toggleJournal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return null
}
