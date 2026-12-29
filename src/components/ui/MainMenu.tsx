import { useGameStore } from '../../game/store'
import { SettingsPanel } from './SettingsPanel'

export function MainMenu() {
  const phase = useGameStore((state) => state.phase)
  const settingsOpen = useGameStore((state) => state.settingsOpen)
  const startGame = useGameStore((state) => state.startGame)
  const openSettings = useGameStore((state) => state.openSettings)

  if (phase !== 'menu') return null

  return (
    <div className="menu-screen">
      {settingsOpen ? (
        <SettingsPanel />
      ) : (
        <section className="panel" aria-labelledby="menu-title">
          <p className="eyebrow">A sealed hall</p>
          <h1 id="menu-title">The Hollow Academy</h1>
          <p className="lede">
            The vestibule is quiet. Walk the grounds in a later rite. For now, the
            academy is only a shape in the dark.
          </p>
          <div className="menu-actions">
            <button type="button" className="primary" onClick={startGame}>
              Start Game
            </button>
            <button type="button" className="ghost" onClick={openSettings}>
              Settings
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
