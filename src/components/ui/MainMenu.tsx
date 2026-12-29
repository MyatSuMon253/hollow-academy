import { useGameStore } from '../../game/store'
import { SettingsPanel } from './SettingsPanel'

export function MainMenu() {
  const phase = useGameStore((state) => state.phase)
  const settingsOpen = useGameStore((state) => state.settingsOpen)
  const hasSave = useGameStore((state) => state.hasSave)
  const startGame = useGameStore((state) => state.startGame)
  const continueGame = useGameStore((state) => state.continueGame)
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
            A mark has appeared on the courtyard stones.
            Chapter 01: The Bell Beneath the Academy.
          </p>
          <div className="menu-actions">
            {hasSave && (
              <button type="button" className="primary" onClick={() => continueGame()}>
                Continue
              </button>
            )}
            <button type="button" className={hasSave ? 'ghost' : 'primary'} onClick={startGame}>
              {hasSave ? 'New Game' : 'Start Game'}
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
