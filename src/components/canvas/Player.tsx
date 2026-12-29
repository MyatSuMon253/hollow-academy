import { useFrame } from '@react-three/fiber'
import { CapsuleCollider, RigidBody, useBeforePhysicsStep, useRapier } from '@react-three/rapier'
import { useEffect, useRef } from 'react'
import type { Group } from 'three'
import { Vector3 } from 'three'
import type { RapierCollider, RapierRigidBody } from '@react-three/rapier'
import { heldKeys } from '../ui/GameInput'
import { audio } from '../../game/audio'
import { ZONES, THRESHOLD } from '../../game/config/world'
import { PLAYER_SPAWN } from '../../game/config/world'
import { nearestPrompt } from '../../game/logic/interactions'
import { runtime } from '../../game/runtime'
import { useGameStore } from '../../game/store'
import { CharacterModel } from './CharacterModel'

interface CharacterController {
  enableAutostep(maxHeight: number, minWidth: number, includeDynamic: boolean): void
  enableSnapToGround(distance: number): void
  setSlideEnabled(enabled: boolean): void
  setMaxSlopeClimbAngle(angle: number): void
  computeColliderMovement(
    collider: RapierCollider,
    desired: { x: number; y: number; z: number },
  ): { x: number; y: number; z: number }
  computedGrounded(): boolean
}

const WALK_SPEED = 3.45
const SPRINT_SPEED = 6.1

export function Player() {
  const body = useRef<RapierRigidBody>(null)
  const facing = useRef<Group>(null)
  const controller = useRef<CharacterController | null>(null)
  const vertical = useRef(0)
  const horizontal = useRef(new Vector3())
  const desired = useRef(new Vector3())
  const grounded = useRef(true)
  const jumpLatched = useRef(false)
  const lastTime = useRef(performance.now())
  const { world } = useRapier()

  useEffect(() => {
    runtime.position.set(...PLAYER_SPAWN.position)
    runtime.yaw = PLAYER_SPAWN.yaw
    const created = world.createCharacterController(0.03) as CharacterController
    created.enableAutostep(0.34, 0.2, true)
    created.enableSnapToGround(0.32)
    created.setSlideEnabled(true)
    created.setMaxSlopeClimbAngle(Math.PI / 3)
    controller.current = created
    return () => {
      world.removeCharacterController(created)
      controller.current = null
    }
  }, [world])

  useEffect(() => {
    const onMouse = (event: MouseEvent): void => {
      if (!runtime.pointerLocked) return
      runtime.yaw += event.movementX * 0.0022
      runtime.pitch = Math.min(0.62, Math.max(-0.18, runtime.pitch + event.movementY * 0.0018))
    }
    window.addEventListener('mousemove', onMouse)
    return () => window.removeEventListener('mousemove', onMouse)
  }, [])

  useBeforePhysicsStep(() => {
    const rigidBody = body.current
    const character = controller.current
    if (!rigidBody || !character) return
    const collider = rigidBody.collider(0)
    if (!collider) return

    const now = performance.now()
    const dt = Math.min(0.05, (now - lastTime.current) / 1000)
    lastTime.current = now
    const state = useGameStore.getState()
    const blocked =
      state.phase !== 'playing' ||
      Boolean(state.dialogueNodeId || state.examine || state.placementOpen || state.questLogOpen || state.inventoryOpen) ||
      (state.crossedThreshold && !state.completionDismissed)

    const keys = heldKeys()
    const yaw = runtime.yaw
    let inputX = 0
    let inputZ = 0
    if (!blocked) {
      const forwardX = Math.sin(yaw)
      const forwardZ = -Math.cos(yaw)
      const rightX = Math.cos(yaw)
      const rightZ = Math.sin(yaw)
      if (keys.has('KeyW')) {
        inputX += forwardX
        inputZ += forwardZ
      }
      if (keys.has('KeyS')) {
        inputX -= forwardX
        inputZ -= forwardZ
      }
      if (keys.has('KeyD')) {
        inputX += rightX
        inputZ += rightZ
      }
      if (keys.has('KeyA')) {
        inputX -= rightX
        inputZ -= rightZ
      }
    }
    const inputLength = Math.hypot(inputX, inputZ)
    if (inputLength > 0) {
      inputX /= inputLength
      inputZ /= inputLength
    }
    const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight')
    const targetSpeed = inputLength > 0 ? (sprinting ? SPRINT_SPEED : WALK_SPEED) : 0
    const blend = 1 - Math.exp(-12 * dt)
    horizontal.current.x += (inputX * targetSpeed - horizontal.current.x) * blend
    horizontal.current.z += (inputZ * targetSpeed - horizontal.current.z) * blend

    if (grounded.current && vertical.current < 0) vertical.current = -2.2
    vertical.current += -18 * dt
    const jumping = keys.has('Space')
    if (!blocked && grounded.current && jumping && !jumpLatched.current) {
      vertical.current = 6.1
      jumpLatched.current = true
    }
    if (!jumping) jumpLatched.current = false

    desired.current.set(horizontal.current.x * dt, vertical.current * dt, horizontal.current.z * dt)
    const movement = character.computeColliderMovement(collider, desired.current)
    const current = rigidBody.translation()
    const next = {
      x: current.x + movement.x,
      y: current.y + movement.y,
      z: current.z + movement.z,
    }
    rigidBody.setNextKinematicTranslation(next)
    grounded.current = character.computedGrounded()
    runtime.position.set(next.x, next.y, next.z)
    runtime.speed = Math.hypot(horizontal.current.x, horizontal.current.z)
    runtime.grounded = grounded.current
    if (facing.current) facing.current.rotation.y = -yaw
    audio.footstep(dt, runtime.speed, runtime.grounded && !blocked)

    const zone = next.z < ZONES.sanctumZ && state.gateOpen ? 'sanctum' : 'vestibule'
    runtime.zone = zone
    state.setZone(zone)
    const prompt = blocked
      ? null
      : nearestPrompt([next.x, next.y, next.z], state)
    state.setPrompt(prompt)
    const thresholdDistance = Math.hypot(next.x - THRESHOLD.position[0], next.z - THRESHOLD.position[2])
    if (state.gateOpen && thresholdDistance < THRESHOLD.radius) state.markThreshold()
  })

  useFrame(() => {
    if (facing.current) facing.current.rotation.y = -runtime.yaw
  })

  return (
    <RigidBody
      ref={body}
      type="kinematicPosition"
      colliders={false}
      position={PLAYER_SPAWN.position}
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[0.4, 0.28]} position={[0, 0.68, 0]} friction={1} />
      <group ref={facing}>
        <CharacterModel />
      </group>
    </RigidBody>
  )
}
