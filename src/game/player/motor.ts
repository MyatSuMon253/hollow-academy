import type { RapierContext, RapierRigidBody } from '@react-three/rapier'
import { Vector3 } from 'three'
import { PLAYER } from '../config/player.ts'

export function createPlayerMotor(world: RapierContext['world']) {
  const controller = world.createCharacterController(PLAYER.capsule.skin)
  controller.enableAutostep(PLAYER.stepHeight, 0.2, false)
  controller.enableSnapToGround(PLAYER.stepHeight)
  controller.setSlideEnabled(true)
  // Keep enough separation to slide instead of repeatedly catching on the same face.
  controller.setNormalNudgeFactor(0.002)

  const velocity = new Vector3()
  const change = new Vector3()
  const motion = { speed: 0, yaw: PLAYER.spawn.yaw }
  let verticalSpeed = 0

  function step(body: RapierRigidBody, keys: ReadonlySet<string>, yaw: number) {
    const dt = world.timestep
    const forward = Number(keys.has('KeyW')) - Number(keys.has('KeyS'))
    const right = Number(keys.has('KeyD')) - Number(keys.has('KeyA'))
    const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight')
    const speed = PLAYER.speed * (sprint ? PLAYER.sprintMultiplier : 1)
    const rate = forward || right ? PLAYER.acceleration : PLAYER.deceleration

    // The model faces local +Z. Normalize before accelerating to cap diagonals.
    change.set(-right, 0, forward).applyAxisAngle(UP, yaw).setLength(speed)
    velocity.add(change.sub(velocity).clampLength(0, rate * dt))
    // Static floors need no further correction while standing still.
    if (velocity.lengthSq() === 0 && controller.computedGrounded()) {
      motion.speed = 0
      return
    }
    verticalSpeed += world.gravity.y * dt
    change.copy(velocity).setY(verticalSpeed).multiplyScalar(dt)

    controller.computeColliderMovement(body.collider(0), change)
    const delta = controller.computedMovement()
    if (controller.computedGrounded()) verticalSpeed = 0

    // A head-on contact can produce tiny sideways solver nudges. Discard them
    // and release blocked momentum so reversing off the wall is responsive.
    const progress = delta.x * velocity.x + delta.z * velocity.z
    if (progress <= velocity.length() * 0.0003) {
      delta.x = delta.z = 0
      velocity.set(0, 0, 0)
    }

    const next = body.translation()
    next.x += delta.x
    next.y += delta.y
    next.z += delta.z
    body.setNextKinematicTranslation(next)

    // Drive the gait from the distance actually covered, including wall slides.
    motion.speed = Math.hypot(delta.x, delta.z) / dt
    if (motion.speed > 0.1) motion.yaw = Math.atan2(delta.x, delta.z)
  }

  return { step, motion, dispose: () => world.removeCharacterController(controller) }
}

const UP = new Vector3(0, 1, 0)
