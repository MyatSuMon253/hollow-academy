import { useGameStore } from '../../game/store'

export function PlayChrome() {
  const phase = useGameStore((state) => state.phase)
  const returnToMenu = useGameStore((state) => state.returnToMenu)

  if (phase !== 'playing') return null

  return (
    <div className="play-chrome">
      <button type="button" className="ghost" onClick={returnToMenu}>
        Menu
      </button>
      <p>
        WASD to move · Shift to sprint<br />
        Drag to look or click to lock the mouse.<br />
        Esc releases the mouse.
      </p>
    </div>
  )
}
