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
      <p>Drag to look around the grounds. Walking is not in this build yet.</p>
    </div>
  )
}
