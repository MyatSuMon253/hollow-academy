import { Vector3 } from 'three'
import { PLAYER_SPAWN } from './config/world'

export const runtime = {
  position: new Vector3(...PLAYER_SPAWN.position),
  yaw: PLAYER_SPAWN.yaw,
  pitch: 0.32,
  speed: 0,
  grounded: true,
  zone: 'vestibule' as 'vestibule' | 'sanctum',
  suppressPause: false,
  pointerLocked: false,
}

export function resetRuntime(): void {
  runtime.position.set(...PLAYER_SPAWN.position)
  runtime.yaw = PLAYER_SPAWN.yaw
  runtime.pitch = 0.32
  runtime.speed = 0
  runtime.grounded = true
  runtime.zone = 'vestibule'
  runtime.suppressPause = false
}
