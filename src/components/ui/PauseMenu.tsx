import { useGameStore } from '../../game/store'
import { requestLookLock } from './look'

export function PauseMenu() {
  const phase = useGameStore((state) => state.phase)
  const resume = useGameStore((state) => state.resume)
  const returnToTitle = useGameStore((state) => state.returnToTitle)
  if (phase !== 'paused') return null

  return (
    <div className="pause-screen">
      <section className="pause-panel">
        <p className="eyebrow">Paused</p>
        <h2>The lamps keep burning</h2>
        <p>Look around with the mouse once you resume. The hall will be where you left it.</p>
        <div className="controls">
          <span>WASD</span>
          <span>Shift</span>
          <span>Space</span>
          <span>E</span>
          <span>Tab</span>
          <span>I</span>
          <span>Esc</span>
        </div>
        <div className="row">
          <button
            className="primary"
            type="button"
            onClick={() => {
              resume()
              requestLookLock()
            }}
          >
            Resume
          </button>
          <button className="ghost" type="button" onClick={returnToTitle}>
            Return to title
          </button>
        </div>
      </section>
    </div>
  )
}
