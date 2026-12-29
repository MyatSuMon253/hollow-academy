import { currentObjective } from '../../game/quest/engine'
import { useQuestStore } from '../../game/quest/store'
import { useInteractionStore } from '../../game/interaction/store'
import { useGameStore } from '../../game/store'

export function JournalPanel() {
  const playing = useGameStore((state) => state.phase === 'playing' || state.phase === 'paused')
  const open = useQuestStore((state) => state.journalOpen)
  const definition = useQuestStore((state) => state.definition)
  const progress = useQuestStore((state) => state.progress)
  const closeJournal = useQuestStore((state) => state.closeJournal)
  const clues = useInteractionStore((state) => state.clues)

  if (!playing || !open) return null

  const active = currentObjective(definition, progress)

  return (
    <div className="interaction-overlay journal-overlay">
      <section className="panel journal-panel" aria-labelledby="journal-title">
        <p className="eyebrow">{definition.chapter}</p>
        <h1 id="journal-title">{definition.title}</h1>
        <p className="lede">{definition.summary}</p>

        <h2>Active quest</h2>
        <p>{progress.completed ? 'Chapter complete.' : active?.detail ?? definition.summary}</p>

        <h2>Objectives</h2>
        <ul className="journal-list">
          {definition.objectives.map((objective) => {
            const done = progress.completedObjectiveIds.includes(objective.id)
            return (
              <li key={objective.id} className={done ? 'done' : undefined}>
                {done ? 'Completed' : 'Open'}: {objective.title}
              </li>
            )
          })}
        </ul>

        <h2>Discovered clues</h2>
        {clues.length === 0 ? (
          <p>No clues collected yet.</p>
        ) : (
          <ul className="journal-list">
            {clues.map((clue) => (
              <li key={clue.id}>
                <strong>{clue.title}.</strong> {clue.text}
              </li>
            ))}
          </ul>
        )}

        <h2>Story notes</h2>
        {progress.journal.length === 0 ? (
          <p>The journal is still empty.</p>
        ) : (
          <ul className="journal-list">
            {progress.journal.map((entry) => (
              <li key={entry.id}>
                <strong>{entry.title}.</strong> {entry.text}
              </li>
            ))}
          </ul>
        )}

        <div className="menu-actions">
          <button type="button" className="ghost" onClick={closeJournal}>
            Close journal
          </button>
        </div>
      </section>
    </div>
  )
}
