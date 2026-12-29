import { useGameStore } from '../../game/store'

export function PlayChrome() {
  const phase = useGameStore((state) => state.phase)
  const pauseGame = useGameStore((state) => state.pauseGame)

  if (phase !== 'playing') return null

  return (
    <div className="play-chrome">
      <button type="button" className="ghost" onClick={pauseGame}>
        Pause
      </button>
      <p>
        WASD to move · Shift to sprint · E to interact<br />
        J journal · Esc pause
      </p>
    </div>
  )
}
