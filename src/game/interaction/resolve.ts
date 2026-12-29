import { INTERACTION_BINDINGS } from '../config/interactables.ts'
import { emitInteraction } from './events.ts'
import { useInteractionStore } from './store.ts'
import type { InteractableDefinition } from './types.ts'

export function promptFor(definition: InteractableDefinition) {
  if (definition.kind !== 'door') return definition.prompt
  const door = useInteractionStore.getState().doors[definition.id]
  if (door?.locked) return definition.lockedPrompt ?? definition.prompt
  if (door?.open) return 'Close the door'
  return definition.unlockedPrompt ?? definition.prompt
}

export function activateInteractable(definition: InteractableDefinition) {
  const store = useInteractionStore.getState()

  if (definition.kind === 'inspect') {
    store.openInspection({
      interactableId: definition.id,
      title: definition.title,
      body: definition.body ?? '',
      page: 0,
    })
    emitInteraction({ type: 'inspect', interactableId: definition.id, kind: definition.kind })
    return
  }

  if (definition.kind === 'book') {
    store.openInspection({
      interactableId: definition.id,
      title: definition.title,
      body: definition.pages?.[0] ?? definition.body ?? '',
      pages: definition.pages,
      page: 0,
      collectable: definition.clue,
    })
    emitInteraction({ type: 'book:read', interactableId: definition.id, kind: definition.kind })
    return
  }

  if (definition.kind === 'clue' && definition.clue) {
    store.collectClue(definition.clue, definition.id)
    store.openInspection({
      interactableId: definition.id,
      title: definition.clue.title,
      body: definition.clue.text,
      page: 0,
    })
    emitInteraction({
      type: 'clue:collected',
      interactableId: definition.id,
      kind: definition.kind,
      payload: { clueId: definition.clue.id },
    })
    applyBindings('clue:collected', definition.clue.id)
    return
  }

  if (definition.kind === 'door') {
    const door = store.doors[definition.id]
    if (door?.locked) {
      store.openInspection({
        interactableId: definition.id,
        title: definition.title,
        body: definition.body ?? 'The door is locked.',
        page: 0,
      })
      emitInteraction({ type: 'door:locked', interactableId: definition.id, kind: definition.kind })
      return
    }
    const open = !door?.open
    store.setDoor(definition.id, { open })
    emitInteraction({
      type: open ? 'door:opened' : 'door:closed',
      interactableId: definition.id,
      kind: definition.kind,
    })
    return
  }

  if (definition.kind === 'npc' && definition.dialogue?.length) {
    store.openDialogue({
      interactableId: definition.id,
      lines: definition.dialogue,
      index: 0,
    })
    emitInteraction({ type: 'npc:talk', interactableId: definition.id, kind: definition.kind })
  }
}

export function collectInspectionClue() {
  const inspection = useInteractionStore.getState().inspection
  const clue = inspection?.collectable
  if (!inspection || !clue) return
  useInteractionStore.getState().collectClue(clue, inspection.interactableId)
  emitInteraction({
    type: 'clue:collected',
    interactableId: inspection.interactableId,
    kind: 'book',
    payload: { clueId: clue.id },
  })
  applyBindings('clue:collected', clue.id)
}

function applyBindings(eventType: string, clueId: string) {
  for (const binding of INTERACTION_BINDINGS) {
    if (binding.on === eventType && binding.clueId === clueId) {
      useInteractionStore.getState().setDoor(binding.unlockDoor, { locked: false })
      emitInteraction({
        type: 'door:unlocked',
        interactableId: binding.unlockDoor,
        kind: 'door',
        payload: { clueId },
      })
    }
  }
}
