import { useFrame } from '@react-three/fiber'
import { useRapier } from '@react-three/rapier'
import { useEffect, useRef } from 'react'
import { INTERACTION } from '../../../game/config/interactables'
import { findFocusedInteractable } from '../../../game/interaction/detect'
import { listInteractables } from '../../../game/interaction/registry'
import { activateInteractable, promptFor } from '../../../game/interaction/resolve'
import { interactionBusy, useInteractionStore } from '../../../game/interaction/store'
import { useGameStore } from '../../../game/store'

export function InteractionManager() {
  const { world, rapier } = useRapier()
  const focused = useRef<string | null>(null)
  const pressed = useRef(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat) return
      if (event.code === 'Escape') {
        const store = useInteractionStore.getState()
        store.closeInspection()
        store.closeDialogue()
        return
      }
      if (event.code !== 'KeyE' || interactionBusy()) return
      pressed.current = true
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useFrame(() => {
    if (useGameStore.getState().phase !== 'playing') return
    const store = useInteractionStore.getState()
    if (store.inspection || store.dialogue) {
      store.setPrompt(null, null)
      focused.current = null
      pressed.current = false
      return
    }

    const player = world.bodies.getAll().find((body) => body.isKinematic())
    if (!player) return
    const translation = player.translation()
    const target = findFocusedInteractable({
      origin: {
        x: translation.x,
        y: translation.y - 0.2 + INTERACTION.originHeight,
        z: translation.z,
      },
      interactables: listInteractables().values(),
      world,
      rapier,
      playerBody: player,
      hiddenIds: new Set(
        [...listInteractables().values()]
          .filter((entry) => entry.hideWhenCollected && store.collectedIds.includes(entry.definition.id))
          .map((entry) => entry.definition.id),
      ),
    })

    const nextId = target?.definition.id ?? null
    if (nextId !== focused.current) {
      focused.current = nextId
      store.setPrompt(nextId, target ? promptFor(target.definition) : null)
    } else if (target) {
      store.setPrompt(nextId, promptFor(target.definition))
    }

    if (pressed.current && target) activateInteractable(target.definition)
    pressed.current = false
  })

  return null
}
