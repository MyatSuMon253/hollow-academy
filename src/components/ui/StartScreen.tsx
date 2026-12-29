import { useGameStore } from '../../game/store'
import { requestLookLock } from './look'

export function StartScreen() {
  const phase = useGameStore((state) => state.phase)
  const worldReady = useGameStore((state) => state.worldReady)
  const startGame = useGameStore((state) => state.startGame)
  if (phase !== 'menu') return null

  return (
    <div className="start-screen">
      <section className="start-panel">
        <p className="eyebrow">A sealed hall</p>
        <h1>The Hollow Academy</h1>
        <p className="lede">
          The Vestibule of Echoes has kept its rite. Find what the hall hid, and speak the vow in the order the stone remembers.
        </p>
        <div className="controls">
          <span>Click to look</span>
          <span>WASD move</span>
          <span>Shift sprint</span>
          <span>Space jump</span>
          <span>E interact</span>
          <span>Tab quests</span>
          <span>I satchel</span>
          <span>Esc pause</span>
        </div>
        <button
          className="primary"
          type="button"
          disabled={!worldReady}
          onClick={() => {
            startGame()
            requestLookLock()
          }}
        >
          Enter the vestibule
        </button>
        {!worldReady ? <p className="loading-note">The hall is settling…</p> : null}
      </section>
    </div>
  )
}
