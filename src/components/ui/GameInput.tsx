import { useEffect } from 'react'
import { getDialogueNode } from '../../game/config/dialogue'
import { runtime } from '../../game/runtime'
import { useGameStore } from '../../game/store'
import { bindPointerLock } from './look'

const held = new Set<string>()

export function heldKeys(): ReadonlySet<string> {
  return held
}

function modalOpen(): boolean {
  const state = useGameStore.getState()
  return Boolean(
    state.dialogueNodeId ||
      state.examine ||
      state.placementOpen ||
      state.questLogOpen ||
      state.inventoryOpen ||
      (state.crossedThreshold && !state.completionDismissed),
  )
}

export function GameInput() {
  useEffect(() => bindPointerLock(), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.repeat) return
      held.add(event.code)
      const state = useGameStore.getState()
      if (event.code === 'Tab' || event.code === 'Space') event.preventDefault()
      if (state.phase === 'menu') return

      if (event.code === 'Escape') {
        event.preventDefault()
        if (state.dialogueNodeId || state.examine || state.placementOpen || state.questLogOpen || state.inventoryOpen) {
          state.closePanels()
          return
        }
        if (state.crossedThreshold && !state.completionDismissed) {
          state.dismissCompletion()
          return
        }
        if (state.phase === 'paused') {
          state.resume()
          return
        }
        if (state.phase === 'playing' && !runtime.pointerLocked) state.pause()
        return
      }

      if (state.phase !== 'playing') return

      if (state.dialogueNodeId && /^Digit[1-9]$/.test(event.code)) {
        const node = getDialogueNode(state.dialogueNodeId)
        const index = Number(event.code.slice(5)) - 1
        if (node?.choices && node.choices[index]) state.advanceDialogue(index)
        return
      }

      if (event.code === 'KeyE') {
        if (state.dialogueNodeId) {
          const node = getDialogueNode(state.dialogueNodeId)
          if (node && !node.choices) state.advanceDialogue()
          return
        }
        if (state.examine) {
          state.closeExamine()
          return
        }
        if (!modalOpen() && state.prompt) state.interact(state.prompt.id)
        return
      }

      if (modalOpen()) return
      if (event.code === 'KeyI') state.toggleInventory()
      if (event.code === 'Tab') state.toggleQuestLog()
    }

    const onKeyUp = (event: KeyboardEvent): void => {
      held.delete(event.code)
    }

    const clear = (): void => {
      held.clear()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clear)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clear)
      held.clear()
    }
  }, [])

  return null
}
