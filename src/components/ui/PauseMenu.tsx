import { persistProgress } from '../../game/save/session'
import { useGameStore } from '../../game/store'
import { useQuestStore } from '../../game/quest/store'
import { SettingsPanel } from './SettingsPanel'

export function PauseMenu() {
  const phase = useGameStore((state) => state.phase)
  const pausePanel = useGameStore((state) => state.pausePanel)
  const resumeGame = useGameStore((state) => state.resumeGame)
  const returnToMenu = useGameStore((state) => state.returnToMenu)
  const setPausePanel = useGameStore((state) => state.setPausePanel)
  const openJournal = useQuestStore((state) => state.toggleJournal)

  if (phase !== 'paused') return null

  if (pausePanel === 'settings') {
    return (
      <div className="menu-screen">
        <SettingsPanel />
      </div>
    )
  }

  if (pausePanel !== 'root') return null

  return (
    <div className="menu-screen">
      <section className="panel" aria-labelledby="pause-title">
        <p className="eyebrow">Paused</p>
        <h1 id="pause-title">The Hollow Academy</h1>
        <div className="menu-actions">
          <button type="button" className="primary" onClick={resumeGame}>
            Resume
          </button>
          <button
            type="button"
            className="ghost"
            onClick={() => {
              setPausePanel('journal')
              openJournal()
            }}
          >
            Journal
          </button>
          <button type="button" className="ghost" onClick={() => setPausePanel('inventory')}>
            Inventory
          </button>
          <button type="button" className="ghost" onClick={() => setPausePanel('map')}>
            Map
          </button>
          <button type="button" className="ghost" onClick={() => setPausePanel('settings')}>
            Settings
          </button>
          <button
            type="button"
            className="ghost"
            onClick={() => {
              persistProgress()
            }}
          >
            Save
          </button>
          <button type="button" className="ghost" onClick={returnToMenu}>
            Main menu
          </button>
        </div>
      </section>
    </div>
  )
}
