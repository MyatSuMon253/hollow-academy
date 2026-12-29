import { useEffect } from 'react'
import { QUESTS } from '../../game/config/quests'
import { useGameStore } from '../../game/store'
import { releaseLookLock } from './look'

export function QuestLog() {
  const open = useGameStore((state) => state.questLogOpen)
  const done = useGameStore((state) => state.objectivesDone)
  const closePanels = useGameStore((state) => state.closePanels)

  useEffect(() => {
    if (open) releaseLookLock()
  }, [open])

  if (!open) return null

  return (
    <section className="panel quest-log" role="dialog" aria-label="Quests">
      <h2>Quests</h2>
      {QUESTS.map((quest) => (
        <div className="quest-block" key={quest.id}>
          <p className="speaker">{quest.optional ? 'Marginal' : 'Main'}</p>
          <strong>{quest.title}</strong>
          <p className="quest-copy">{quest.summary}</p>
          <ul className="quest-list">
            {quest.objectives.map((objective) => {
              const complete = done.includes(objective.id)
              return (
                <li key={objective.id} className={complete ? 'quest-item done' : 'quest-item'}>
                  <span className="mark">{complete ? '✓' : '·'}</span>
                  <span>{objective.label}</span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <div className="row">
        <button type="button" onClick={closePanels}>
          Close
        </button>
      </div>
    </section>
  )
}
