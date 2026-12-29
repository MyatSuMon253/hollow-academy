import type { Checkpoint, SceneId } from '../save/schema'

export const CHECKPOINTS: readonly Checkpoint[] = [
  { id: 'courtyard', scene: 'courtyard', position: [0, 0.82, 14], yaw: Math.PI },
  { id: 'library', scene: 'library', position: [-12.2, 0.82, 12], yaw: Math.PI / 2 },
  { id: 'archive', scene: 'archive', position: [-15, 0.82, 6.4], yaw: Math.PI },
]

export function sceneFromPosition(x: number, z: number): SceneId {
  if (x < -10.2 && z < 7.8) return 'archive'
  if (x < -10.2 && z <= 16.2) return 'library'
  return 'courtyard'
}

export function checkpointById(id: string) {
  return CHECKPOINTS.find((checkpoint) => checkpoint.id === id) ?? CHECKPOINTS[0]
}
