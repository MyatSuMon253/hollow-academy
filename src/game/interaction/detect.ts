import type { RapierContext, RapierRigidBody } from '@react-three/rapier'
import { INTERACTION } from '../config/interactables.ts'
import type { InteractablePose, RegisteredInteractable } from './types.ts'

export interface FocusQuery {
  origin: InteractablePose
  interactables: Iterable<RegisteredInteractable>
  world: RapierContext['world']
  rapier: RapierContext['rapier']
  playerBody?: RapierRigidBody
  hiddenIds?: ReadonlySet<string>
}

export function distanceTo(a: InteractablePose, b: InteractablePose) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
}

export function hasLineOfSight(
  world: RapierContext['world'],
  rapier: RapierContext['rapier'],
  origin: InteractablePose,
  target: InteractablePose,
  playerBody?: RapierRigidBody,
  targetHandle?: number,
) {
  const dx = target.x - origin.x
  const dy = target.y - origin.y
  const dz = target.z - origin.z
  const distance = Math.hypot(dx, dy, dz)
  if (distance < 0.001) return true

  const ray = new rapier.Ray(origin, { x: dx / distance, y: dy / distance, z: dz / distance })
  const hit = world.castRay(
    ray,
    distance,
    true,
    rapier.QueryFilterFlags.EXCLUDE_SENSORS,
    undefined,
    undefined,
    playerBody,
    (collider) => collider.handle !== targetHandle,
  )
  return !hit || hit.timeOfImpact >= distance - INTERACTION.losPadding
}

export function findFocusedInteractable({
  origin,
  interactables,
  world,
  rapier,
  playerBody,
  hiddenIds,
}: FocusQuery) {
  let best: RegisteredInteractable | null = null
  let bestDistance = Infinity

  for (const entry of interactables) {
    if (hiddenIds?.has(entry.definition.id)) continue
    const pose = entry.getPose()
    const target = { x: pose.x, y: pose.y + entry.definition.focusHeight, z: pose.z }
    const distance = distanceTo(origin, target)
    if (distance > entry.definition.radius || distance >= bestDistance) continue
    if (!hasLineOfSight(world, rapier, origin, target, playerBody, entry.colliderHandle)) continue
    best = entry
    bestDistance = distance
  }

  return best
}
