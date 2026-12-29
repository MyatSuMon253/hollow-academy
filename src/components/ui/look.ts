import { useGameStore } from '../../game/store'
import { runtime } from '../../game/runtime'

export function requestLookLock(): void {
  const canvas = document.querySelector('canvas')
  if (!canvas) return
  runtime.suppressPause = false
  if (document.pointerLockElement !== canvas) {
    void canvas.requestPointerLock()
  }
}

export function releaseLookLock(): void {
  runtime.suppressPause = true
  if (document.pointerLockElement) document.exitPointerLock()
}

export function bindPointerLock(): () => void {
  const onChange = (): void => {
    runtime.pointerLocked = document.pointerLockElement instanceof HTMLCanvasElement
    document.body.classList.toggle('look-locked', runtime.pointerLocked)
    const phase = useGameStore.getState().phase
    if (!runtime.pointerLocked && !runtime.suppressPause && phase === 'playing') {
      useGameStore.getState().pause()
    }
  }
  document.addEventListener('pointerlockchange', onChange)
  return () => document.removeEventListener('pointerlockchange', onChange)
}
