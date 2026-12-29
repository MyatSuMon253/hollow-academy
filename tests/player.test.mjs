import assert from 'node:assert/strict'
import test from 'node:test'
import rapier from '@dimforge/rapier3d-compat'
import { Group, PerspectiveCamera } from 'three'
import { CENTER_HEIGHT, PLAYER } from '../src/game/config/player.ts'
import { createFollowCamera } from '../src/game/player/followCamera.ts'
import { createPlayerMotor } from '../src/game/player/motor.ts'

await rapier.init()

function setup(t) {
  const world = new rapier.World({ x: 0, y: -9.81, z: 0 })
  const box = (x, y, z, hx, hy, hz) =>
    world.createCollider(rapier.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z))
  box(0, -0.3, 0, 36, 0.3, 36)
  const body = world.createRigidBody(rapier.RigidBodyDesc.kinematicPositionBased().setTranslation(0, 2, 0))
  const { halfHeight, radius } = PLAYER.capsule
  world.createCollider(rapier.ColliderDesc.capsule(halfHeight, radius), body)
  const motor = createPlayerMotor(world)
  t.after(() => {
    motor.dispose()
    world.free()
  })
  function step(count, codes = [], yaw = Math.PI) {
    const keys = new Set(codes)
    for (let i = 0; i < count; i++) {
      motor.step(body, keys, yaw)
      world.step()
    }
    return body.translation()
  }
  step(60)
  return { world, body, box, step, motion: motor.motion }
}

test('settles, accelerates camera-relative diagonals, sprints and brakes', (t) => {
  const { body, motion, step } = setup(t)
  assert.ok(Math.abs(body.translation().y - CENTER_HEIGHT) < 0.02)
  const keys = ['KeyW', 'KeyD']
  step(1, keys, Math.PI / 2)
  assert.ok(motion.speed > 0 && motion.speed < PLAYER.speed)
  const walk = step(60, keys, Math.PI / 2)
  assert.ok(walk.x > 2 && Math.abs(walk.x - walk.z) < 0.03)
  assert.ok(Math.abs(motion.speed - PLAYER.speed) < 0.05)
  step(30, [...keys, 'ShiftRight'], Math.PI / 2)
  assert.ok(Math.abs(motion.speed - PLAYER.speed * PLAYER.sprintMultiplier) < 0.05)
  step(1)
  assert.ok(motion.speed > 0 && motion.speed < PLAYER.speed * PLAYER.sprintMultiplier)
  step(30)
  assert.equal(motion.speed, 0)
})

test('climbs a low step but cannot sprint through a thin wall or drift along it', (t) => {
  const { box, step, motion } = setup(t)
  box(0, 0.08, -3, 3, 0.08, 2)
  box(0, 1.5, -4, 3, 1.5, 0.025)
  const sprint = ['KeyW', 'ShiftLeft']
  const blocked = step(90, sprint)
  assert.ok(blocked.y > CENTER_HEIGHT + 0.15)
  assert.ok(blocked.z > -4 + PLAYER.capsule.radius && blocked.z < -3.55)
  const held = step(600, sprint)
  assert.ok(Math.abs(held.x - blocked.x) < 0.005)
  assert.ok(Math.abs(held.z - blocked.z) < 0.005)
  assert.equal(motion.speed, 0)
  const slide = step(20, ['KeyW', 'KeyD'])
  assert.ok(slide.x > 0.5 && slide.z > -4 + PLAYER.capsule.radius)
})

test('camera sweeps from the rendered player, retracts at walls and ground, and recovers smoothly', (t) => {
  const { world, body, box } = setup(t)
  const follow = createFollowCamera({ world, rapier })
  const camera = new PerspectiveCamera()
  const avatar = new Group()
  avatar.position.copy(body.translation())
  const update = (pitch = 0) => follow(camera, body, avatar, { yaw: Math.PI, pitch }, 1 / 60)
  update()
  assert.equal(camera.position.z, PLAYER.camera.distance)
  const wall = box(0, 1.5, 2, 2, 1.5, 0.1)
  world.step()
  update()
  const blocked = camera.position.z
  assert.ok(blocked > 1.6 && blocked <= 1.9 - PLAYER.camera.radius)
  world.removeCollider(wall, true)
  world.step()
  avatar.position.x = 0.04
  update()
  assert.ok(Math.abs(camera.position.x - avatar.position.x) < 1e-6)
  assert.ok(camera.position.z > blocked && camera.position.z < PLAYER.camera.distance)
  for (let i = 0; i < 90; i++) update()
  assert.ok(camera.position.z > PLAYER.camera.distance - 0.01)
  update(PLAYER.camera.minPitch)
  assert.ok(camera.position.y >= PLAYER.camera.radius && camera.position.y < 0.3)
})
