import assert from 'node:assert/strict'
import test from 'node:test'
import rapier from '@dimforge/rapier3d-compat'
import { findFocusedInteractable } from '../src/game/interaction/detect.ts'

await rapier.init()

function statue(overrides = {}) {
  return {
    definition: {
      id: 'courtyard-statue',
      kind: 'inspect',
      label: 'Founder statue',
      prompt: 'Inspect the statue',
      radius: 2.4,
      title: 'The First Warden',
      focusHeight: 1.2,
      ...overrides,
    },
    getPose: () => ({ x: 0, y: 0, z: 0 }),
  }
}

test('selects a nearby interactable and ignores objects outside the radius', () => {
  const world = new rapier.World({ x: 0, y: -9.81, z: 0 })
  const near = findFocusedInteractable({
    origin: { x: 0, y: 1.2, z: 1.6 },
    interactables: [statue()],
    world,
    rapier,
  })
  const far = findFocusedInteractable({
    origin: { x: 0, y: 1.2, z: 6 },
    interactables: [statue()],
    world,
    rapier,
  })
  world.free()
  assert.equal(near?.definition.id, 'courtyard-statue')
  assert.equal(far, null)
})

test('blocks interaction through a wall', () => {
  const world = new rapier.World({ x: 0, y: -9.81, z: 0 })
  world.createCollider(rapier.ColliderDesc.cuboid(2, 1.5, 0.2).setTranslation(0, 1.5, 1))
  world.step()
  const blocked = findFocusedInteractable({
    origin: { x: 0, y: 1.2, z: 2.1 },
    interactables: [statue()],
    world,
    rapier,
  })
  world.free()
  assert.equal(blocked, null)
})

test('prefers the nearest valid interactable', () => {
  const world = new rapier.World({ x: 0, y: -9.81, z: 0 })
  const book = {
    ...statue({ id: 'courtyard-book', radius: 3 }),
    getPose: () => ({ x: 0.2, y: 0, z: 0.4 }),
  }
  const focused = findFocusedInteractable({
    origin: { x: 0, y: 1.2, z: 1.8 },
    interactables: [statue({ radius: 3 }), book],
    world,
    rapier,
  })
  world.free()
  assert.equal(focused?.definition.id, 'courtyard-book')
})
