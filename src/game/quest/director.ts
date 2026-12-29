import { emitInteraction, onInteraction } from '../interaction/events'
import { useInteractionStore } from '../interaction/store'
import { useQuestStore } from './store'

export function startQuestDirector() {
  return onInteraction((event) => {
    const { unlockDoor } = useQuestStore.getState().handle(event)
    if (!unlockDoor) return
    useInteractionStore.getState().setDoor(unlockDoor, { locked: false })
    emitInteraction({
      type: 'door:unlocked',
      interactableId: unlockDoor,
      kind: 'door',
    })
  })
}
