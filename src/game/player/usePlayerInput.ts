import { useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils } from 'three'
import { PLAYER } from '../config/player'

export function usePlayerInput() {
  const canvas = useThree((state) => state.gl.domElement)
  const input = useRef<{ keys: Set<string>; yaw: number; pitch: number }>({
    keys: new Set<string>(),
    yaw: PLAYER.spawn.yaw,
    pitch: PLAYER.camera.initialPitch,
  })

  useEffect(() => {
    const controls = input.current
    let drag: { id: number; x: number; y: number; moved: boolean } | null = null
    const keyDown = (event: KeyboardEvent) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) controls.keys.add(event.code)
    }
    const keyUp = (event: KeyboardEvent) => controls.keys.delete(event.code)
    const reset = () => {
      controls.keys.clear()
      drag = null
    }
    const pointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || document.pointerLockElement || !event.isPrimary) return
      canvas.setPointerCapture(event.pointerId)
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false }
    }
    const pointerMove = (event: PointerEvent) => {
      let dx = event.movementX
      let dy = event.movementY
      if (document.pointerLockElement !== canvas) {
        if (drag?.id !== event.pointerId) return
        dx = event.clientX - drag.x
        dy = event.clientY - drag.y
        drag.x = event.clientX
        drag.y = event.clientY
        if (dx || dy) drag.moved = true
      }
      controls.yaw -= dx * PLAYER.lookSensitivity
      controls.pitch = MathUtils.clamp(
        controls.pitch + dy * PLAYER.lookSensitivity,
        PLAYER.camera.minPitch,
        PLAYER.camera.maxPitch,
      )
    }
    const pointerUp = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return
      if (!drag.moved && event.pointerType === 'mouse') {
        // Dragging remains available in browsers that disallow pointer lock.
        canvas.requestPointerLock?.()?.catch(() => {})
      }
      drag = null
    }

    const events = new AbortController()
    const options = { signal: events.signal }
    window.addEventListener('keydown', keyDown, options)
    window.addEventListener('keyup', keyUp, options)
    window.addEventListener('blur', reset, options)
    document.addEventListener('visibilitychange', reset, options)
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement !== canvas) reset()
    }, options)
    canvas.addEventListener('pointerdown', pointerDown, options)
    canvas.addEventListener('pointermove', pointerMove, options)
    canvas.addEventListener('pointerup', pointerUp, options)
    canvas.addEventListener('lostpointercapture', () => { drag = null }, options)
    return () => {
      events.abort()
      reset()
      if (document.pointerLockElement === canvas) document.exitPointerLock()
    }
  }, [canvas])

  return input
}
