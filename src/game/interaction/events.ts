import type { InteractionEvent } from './types'

type Listener = (event: InteractionEvent) => void

const listeners = new Set<Listener>()

export function onInteraction(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function emitInteraction(event: InteractionEvent) {
  for (const listener of listeners) listener(event)
}
