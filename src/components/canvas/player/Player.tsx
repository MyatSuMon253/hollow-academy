import { useFrame } from '@react-three/fiber'
import {
  CapsuleCollider,
  RigidBody,
  useBeforePhysicsStep,
  useRapier,
  type RapierRigidBody,
} from '@react-three/rapier'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { MathUtils, type Group } from 'three'
import { PLAYER } from '../../../game/config/player'
import { playerPose } from '../../../game/player/pose'
import { useGameStore } from '../../../game/store'
import { createFollowCamera } from '../../../game/player/followCamera'
import { interactionBusy } from '../../../game/interaction/store'
import { createPlayerMotor } from '../../../game/player/motor'
import { usePlayerInput } from '../../../game/player/usePlayerInput'
import { AnimatedStudent } from './AnimatedStudent'
import { Student } from './Student'

const EMPTY_KEYS = new Set<string>()

export function Player() {
  const { world, rapier } = useRapier()
  const body = useRef<RapierRigidBody>(null)
  const avatar = useRef<Group>(null)
  const motor = useRef<ReturnType<typeof createPlayerMotor> | null>(null)
  const input = usePlayerInput()
  const speed = useRef(0)
  const follow = useMemo(() => createFollowCamera({ world, rapier }), [world, rapier])
  const spawn = useGameStore((state) => state.spawn)

  useEffect(() => {
    const controller = createPlayerMotor(world)
    motor.current = controller
    return () => {
      controller.dispose()
      motor.current = null
    }
  }, [world])

  useBeforePhysicsStep(() => {
    if (!body.current || !motor.current) return
    motor.current.step(
      body.current,
      interactionBusy() || useGameStore.getState().phase === 'paused'
        ? EMPTY_KEYS
        : input.current.keys,
      input.current.yaw,
    )
    speed.current = motor.current.motion.speed
    const translation = body.current.translation()
    playerPose.position = [translation.x, translation.y, translation.z]
    playerPose.yaw = motor.current.motion.yaw
    playerPose.speed = motor.current.motion.speed
  })

  useFrame(({ camera }, dt) => {
    if (!avatar.current || !body.current || !motor.current) return
    const rotation = avatar.current.rotation
    const angle = motor.current.motion.yaw - rotation.y
    const turn = Math.atan2(Math.sin(angle), Math.cos(angle))
    rotation.y = MathUtils.damp(rotation.y, rotation.y + turn, PLAYER.turnRate, dt)
    follow(camera, body.current, avatar.current, input.current, dt)
  })

  useEffect(() => {
    input.current.yaw = spawn.yaw
  }, [input, spawn.yaw])

  return (
    <RigidBody
      ref={body}
      type="kinematicPosition"
      position={spawn.position}
      colliders={false}
      canSleep={false}
    >
      <CapsuleCollider args={[PLAYER.capsule.halfHeight, PLAYER.capsule.radius]} />
      <group ref={avatar} name="Player" rotation={[0, spawn.yaw, 0]}>
        {PLAYER.modelUrl ? (
          <Suspense fallback={<Student speed={speed} />}>
            <AnimatedStudent url={PLAYER.modelUrl} speed={speed} />
          </Suspense>
        ) : <Student speed={speed} />}
      </group>
    </RigidBody>
  )
}
