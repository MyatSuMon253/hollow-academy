import type { InteractionDef, ItemId } from '../types'

export const PLAYER_SPAWN = {
  position: [0, 0.08, 9.4] as [number, number, number],
  yaw: 0,
}

export const LAYOUT = {
  hall: { minX: -9, maxX: 9, minZ: -13.35, maxZ: 15.75, height: 9.15 },
  sanctum: { minX: -4.35, maxX: 4.35, minZ: -20.55, maxZ: -13.35, height: 7.4 },
  gallery: { minX: 6.15, maxX: 8.85, minZ: -2.55, maxZ: 2.55, top: 1.44 },
  gate: { z: -13.4, halfOpening: 1.28, height: 4.35 },
} as const

export const ZONES = {
  sanctumZ: -14.2,
} as const

export const ALTAR = {
  position: [0, 0, -7.15] as [number, number, number],
  top: 1.08,
}

export const ALTAR_SLOTS: readonly [number, number, number][] = [
  [-0.58, 1.12, -7.02],
  [0, 1.12, -7.28],
  [0.58, 1.12, -7.02],
]

export const SIGIL_MESHES: Record<ItemId, readonly [number, number, number]> = {
  'sigil-ash': [-7.2, 0.96, -4.15],
  'sigil-moon': [7.42, 1.72, -0.4],
  'sigil-key': [-6.95, 0.38, -10.45],
}

export const INTERACTIONS: readonly InteractionDef[] = [
  { id: 'elowen', position: [-3.65, 0, 6.15], radius: 2.15, maxHeightDelta: 1.4 },
  { id: 'altar', position: [0, 0, -7.15], radius: 1.7, maxHeightDelta: 1.5 },
  { id: 'inscription', position: [0, 0, -4.9], radius: 1.3, maxHeightDelta: 1.4 },
  { id: 'letter', position: [-7.25, 0, 1.25], radius: 1.35, maxHeightDelta: 1.4 },
  { id: 'plaque', position: [-7.55, 0, 8.55], radius: 1.5, maxHeightDelta: 1.6 },
  { id: 'sigil-ash', position: [-7.2, 0, -4.15], radius: 1.35, maxHeightDelta: 1.45 },
  { id: 'sigil-moon', position: [7.42, 1.44, -0.4], radius: 1.2, maxHeightDelta: 0.95 },
  { id: 'sigil-key', position: [-6.95, 0, -10.45], radius: 1.3, maxHeightDelta: 1.4 },
  { id: 'stele', position: [0, 0, -19.15], radius: 1.7, maxHeightDelta: 1.5 },
]

export const THRESHOLD = {
  position: [0, 0, -16.35] as [number, number, number],
  radius: 1.65,
}

export const NPC_POSITION: readonly [number, number, number] = [-3.65, 0, 6.15]
