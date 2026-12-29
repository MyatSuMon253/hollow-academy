import type { RegisteredInteractable } from './types'

const interactables = new Map<string, RegisteredInteractable>()

export function registerInteractable(entry: RegisteredInteractable) {
  interactables.set(entry.definition.id, entry)
  return () => {
    interactables.delete(entry.definition.id)
  }
}

export function listInteractables() {
  return interactables
}
