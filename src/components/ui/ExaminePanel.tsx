import { useEffect } from 'react'
import { useGameStore } from '../../game/store'
import { releaseLookLock } from './look'

export function ExaminePanel() {
  const examine = useGameStore((state) => state.examine)
  const closeExamine = useGameStore((state) => state.closeExamine)

  useEffect(() => {
    if (examine) releaseLookLock()
  }, [examine])

  if (!examine) return null

  return (
    <section className="panel examine" role="dialog" aria-label={examine.title}>
      <h2>{examine.title}</h2>
      <p>{examine.body}</p>
      <div className="row">
        <button type="button" onClick={closeExamine}>
          Step back
        </button>
      </div>
    </section>
  )
}
