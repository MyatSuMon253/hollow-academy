import { useEffect } from 'react'
import { useGameStore } from '../../game/store'
import { releaseLookLock } from './look'

export function CompletionOverlay() {
  const crossed = useGameStore((state) => state.crossedThreshold)
  const dismissed = useGameStore((state) => state.completionDismissed)
  const dismiss = useGameStore((state) => state.dismissCompletion)
  const visible = crossed && !dismissed

  useEffect(() => {
    if (visible) releaseLookLock()
  }, [visible])

  if (!visible) return null

  return (
    <div className="completion-screen">
      <section className="overlay-card completion" role="dialog" aria-label="Threshold crossed">
        <p className="eyebrow">Threshold</p>
        <h2>The gate accepts the vow</h2>
        <p>
          Beyond it, the inner landing is only a landing: a dark room waiting, and your name not yet spoken by the hall.
          The lamps behind you stay lit. Elowen does not follow.
        </p>
        <p>This is as far as the vestibule remembers.</p>
        <div className="row">
          <button className="primary" type="button" onClick={dismiss}>
            Stay a while
          </button>
        </div>
      </section>
    </div>
  )
}
