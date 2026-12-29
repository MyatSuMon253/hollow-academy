import type { RapierContext, RapierRigidBody } from '@react-three/rapier'
import { MathUtils, Quaternion, Vector3, type Camera, type Object3D } from 'three'
import { CENTER_HEIGHT, PLAYER } from '../config/player.ts'

export function createFollowCamera({ world, rapier }: Pick<RapierContext, 'world' | 'rapier'>) {
  const settings = PLAYER.camera
  const probe = new rapier.Ball(settings.radius)
  const rotation = new Quaternion()
  const pivot = new Vector3()
  const direction = new Vector3()
  let distance: number = settings.distance
  let height: number | undefined

  return function follow(
    camera: Camera,
    body: RapierRigidBody,
    avatar: Object3D,
    look: { yaw: number; pitch: number },
    dt: number,
  ) {
    // Follow the rendered (interpolated) transform, not the most recent physics tick.
    avatar.getWorldPosition(pivot)
    pivot.y += PLAYER.eyeHeight - CENTER_HEIGHT
    height = MathUtils.damp(height ?? pivot.y, pivot.y, 16, dt)
    pivot.y = height
    const { yaw, pitch } = look
    const horizontal = Math.cos(pitch)
    direction.set(-Math.sin(yaw) * horizontal, Math.sin(pitch), -Math.cos(yaw) * horizontal)

    // Sweep the near plane's footprint. Retract immediately, ease back only into clear space.
    const hit = world.castShape(
      pivot, rotation, direction, probe, 0, settings.distance, true,
      rapier.QueryFilterFlags.EXCLUDE_SENSORS, undefined, undefined, body,
    )
    const limit = hit ? Math.max(0, hit.time_of_impact - 0.02) : settings.distance
    distance = Math.min(limit, MathUtils.damp(distance, limit, settings.recoveryRate, dt))
    camera.position.copy(pivot).addScaledVector(direction, distance)
    camera.rotation.set(-pitch, yaw - Math.PI, 0, 'YXZ')
    avatar.visible = distance > 0.65
  }
}
