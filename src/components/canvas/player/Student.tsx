import { useFrame } from '@react-three/fiber'
import { useRef, type RefObject } from 'react'
import { MathUtils, type Group } from 'three'
import { CENTER_HEIGHT, PLAYER } from '../../../game/config/player'

const COAT = '#445675'
const GOLD = '#e8b568'

function Limb({ joint, side, arm = false }: {
  joint: RefObject<Group | null>
  side: number
  arm?: boolean
}) {
  return (
    <group ref={joint} position={[side * (arm ? 0.245 : 0.105), arm ? 1.13 : 0.65, 0]}>
      <mesh castShadow position={[0, -0.24, 0]}>
        <capsuleGeometry args={[arm ? 0.083 : 0.092, 0.41, 4, 8]} />
        <meshStandardMaterial color={arm ? COAT : '#26263a'} />
      </mesh>
      <mesh castShadow position={[0, arm ? -0.5 : -0.57, arm ? 0 : 0.045]}>
        <boxGeometry args={arm ? [0.13, 0.15, 0.13] : [0.175, 0.16, 0.27]} />
        <meshStandardMaterial color="#392b29" />
      </mesh>
    </group>
  )
}

// Placeholder rig, facing +Z. Its gait blends continuously from breathing to a sprint.
export function Student({ speed }: { speed: RefObject<number> }) {
  const torso = useRef<Group>(null!)
  const leftArm = useRef<Group>(null!)
  const rightArm = useRef<Group>(null!)
  const leftLeg = useRef<Group>(null!)
  const rightLeg = useRef<Group>(null!)
  const phase = useRef(0)
  const pace = useRef(0)

  useFrame(({ clock }, dt) => {
    pace.current = MathUtils.damp(pace.current, speed.current, 14, dt)
    const walk = Math.min(1, pace.current / PLAYER.speed)
    const run = MathUtils.smoothstep(pace.current, PLAYER.speed, PLAYER.speed * PLAYER.sprintMultiplier)
    phase.current += dt * (walk * 11 + run * 4)
    const swing = Math.sin(phase.current) * (walk * 0.55 + run * 0.34)
    leftLeg.current.rotation.x = rightArm.current.rotation.x = swing
    rightLeg.current.rotation.x = leftArm.current.rotation.x = -swing
    torso.current.rotation.x = run * 0.16
    torso.current.position.y = Math.sin(clock.elapsedTime * 2.2) * 0.009 + Math.abs(swing) * 0.055
  })

  return (
    <group position-y={-CENTER_HEIGHT}>
      <Limb joint={leftLeg} side={-1} />
      <Limb joint={rightLeg} side={1} />
      <group ref={torso}>
        <Limb joint={leftArm} side={-1} arm />
        <Limb joint={rightArm} side={1} arm />
        <mesh castShadow position-y={0.85} scale-z={0.78}>
          <cylinderGeometry args={[0.21, 0.29, 0.7, 10]} />
          <meshStandardMaterial color={COAT} flatShading />
        </mesh>
        <mesh castShadow position-y={1.403}>
          <dodecahedronGeometry args={[0.232, 1]} />
          <meshStandardMaterial color="#344360" flatShading />
        </mesh>
        <mesh position={[0, 1.403, 0.15]} scale={[0.155, 0.16, 0.09]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#201d26" />
        </mesh>
        <mesh position-y={1.22}>
          <cylinderGeometry args={[0.23, 0.265, 0.115, 10]} />
          <meshStandardMaterial color={GOLD} />
        </mesh>
        <mesh position={[-0.09, 1, -0.214]} rotation-x={0.16}>
          <boxGeometry args={[0.115, 0.42, 0.04]} />
          <meshStandardMaterial color={GOLD} />
        </mesh>
      </group>
    </group>
  )
}
