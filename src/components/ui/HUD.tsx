import { useEffect, useState } from 'react'
import { QUESTS, currentObjectiveId } from '../../game/config/quests'
import { runtime } from '../../game/runtime'
import { useGameStore } from '../../game/store'

export function HUD() {
  const phase = useGameStore((state) => state.phase)
  const zone = useGameStore((state) => state.zone)
  const prompt = useGameStore((state) => state.prompt)
  const objectivesDone = useGameStore((state) => state.objectivesDone)
  const dialogueNodeId = useGameStore((state) => state.dialogueNodeId)
  const examine = useGameStore((state) => state.examine)
  const placementOpen = useGameStore((state) => state.placementOpen)
  const questLogOpen = useGameStore((state) => state.questLogOpen)
  const inventoryOpen = useGameStore((state) => state.inventoryOpen)
  const crossed = useGameStore((state) => state.crossedThreshold)
  const dismissed = useGameStore((state) => state.completionDismissed)
  const [locked, setLocked] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setLocked(runtime.pointerLocked), 200)
    return () => window.clearInterval(id)
  }, [])

  if (phase === 'menu') return null

  const modal = Boolean(dialogueNodeId || examine || placementOpen || questLogOpen || inventoryOpen || (crossed && !dismissed))
  const objectiveId = currentObjectiveId(objectivesDone)
  const objective = QUESTS[0]?.objectives.find((item) => item.id === objectiveId)
  const place = zone === 'sanctum' ? 'Inner Landing' : 'Vestibule of Echoes'

  return (
    <>
      <div className="hud-top">
        <div className="location">
          <small>The Hollow Academy</small>
          <strong>{place}</strong>
        </div>
        <div className="hint-row">
          E interact
          <br />
          Tab quests · I satchel
        </div>
      </div>
      <div className="hud-bottom">
        <div className={objective ? 'objective' : 'objective done'}>
          <small>Current vow</small>
          <strong>{objective ? objective.label : 'The vestibule remembers you.'}</strong>
        </div>
      </div>
      {phase === 'playing' && !modal && prompt ? (
        <div className="prompt">
          <span className="keycap">E</span>
          {prompt.label}
        </div>
      ) : null}
      {phase === 'playing' && !modal && !locked ? <div className="look-hint">Click the hall to look around</div> : null}
    </>
  )
}
