import { currentObjective } from '../../game/quest/engine'
import { useQuestStore } from '../../game/quest/store'
import { useGameStore } from '../../game/store'

export function QuestHud() {
  const phase = useGameStore((state) => state.phase)
  const definition = useQuestStore((state) => state.definition)
  const progress = useQuestStore((state) => state.progress)

  if (phase !== 'playing' && phase !== 'paused') return null

  const active = currentObjective(definition, progress)
  return (
    <aside className="quest-hud">
      <p className="eyebrow">{definition.chapter}</p>
      <strong>{definition.title}</strong>
      <p>{progress.completed ? 'Chapter complete.' : active?.title}</p>
    </aside>
  )
}
