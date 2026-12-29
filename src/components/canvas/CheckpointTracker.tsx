import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { CHECKPOINTS, sceneFromPosition } from '../../game/config/checkpoints'
import { playFootstep } from '../../game/audio/engine'
import { playerPose } from '../../game/player/pose'
import { noteCheckpoint, persistProgress } from '../../game/save/session'
import { useGameStore } from '../../game/store'

export function CheckpointTracker() {
  const last = useRef('')
  useFrame((_, dt) => {
    if (useGameStore.getState().phase !== 'playing') return
    playFootstep(playerPose.speed, dt)
    const [x, , z] = playerPose.position
    const scene = sceneFromPosition(x, z)
    let next: string = scene
    for (const checkpoint of CHECKPOINTS) {
      const dx = x - checkpoint.position[0]
      const dz = z - checkpoint.position[2]
      if (Math.hypot(dx, dz) <= 2.6) {
        next = checkpoint.id
        noteCheckpoint(checkpoint.id, checkpoint.scene)
        break
      }
    }
    if (next === scene) noteCheckpoint(scene, scene)
    if (last.current !== next) {
      last.current = next
      persistProgress()
    }
  })

  return null
}
