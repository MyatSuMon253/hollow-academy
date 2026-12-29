export const PLAYER = {
  modelUrl: null as string | null,
  spawn: {
    position: [0, 1.2, 14] as [number, number, number],
    yaw: Math.PI,
  },
  eyeHeight: 1.6,
  capsule: {
    radius: 0.35,
    halfHeight: 0.45,
    skin: 0.02,
  },
  speed: 4.5,
  sprintMultiplier: 1.65,
  acceleration: 24,
  deceleration: 32,
  turnRate: 14,
  stepHeight: 0.24,
  lookSensitivity: 0.0022,
  camera: {
    distance: 5.2,
    radius: 0.22,
    initialPitch: 0.12,
    minPitch: -0.65,
    maxPitch: 1.25,
    recoveryRate: 8,
  },
} as const

export const CENTER_HEIGHT = PLAYER.capsule.halfHeight + PLAYER.capsule.radius + PLAYER.capsule.skin
