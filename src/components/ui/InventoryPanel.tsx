import { useInteractionStore } from '../../game/interaction/store'
import { useGameStore } from '../../game/store'

export function InventoryPanel() {
  const phase = useGameStore((state) => state.phase)
  const pausePanel = useGameStore((state) => state.pausePanel)
  const setPausePanel = useGameStore((state) => state.setPausePanel)
  const clues = useInteractionStore((state) => state.clues)

  if (phase !== 'paused' || pausePanel !== 'inventory') return null

  return (
    <div className="menu-screen">
      <section className="panel" aria-labelledby="inventory-title">
        <p className="eyebrow">Satchel</p>
        <h1 id="inventory-title">Inventory</h1>
        {clues.length === 0 ? (
          <p className="lede">Nothing collected yet.</p>
        ) : (
          <ul className="journal-list">
            {clues.map((clue) => (
              <li key={clue.id}>
                <strong>{clue.title}.</strong> {clue.text}
              </li>
            ))}
          </ul>
        )}
        <div className="menu-actions">
          <button type="button" className="primary" onClick={() => setPausePanel('root')}>
            Back
          </button>
        </div>
      </section>
    </div>
  )
}
