import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import type { Group } from 'three'
import { LAYOUT } from '../../game/config/world'
import { useGameStore } from '../../game/store'

const DOOR_WIDTH = 1.34

function DoorLeaf() {
  return (
    <group>
      <mesh position={[0, 2.15, 0]} castShadow>
        <boxGeometry args={[DOOR_WIDTH, 4.2, 0.16]} />
        <meshStandardMaterial color="#3b2a22" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.15, 0.09]}>
        <boxGeometry args={[0.16, 3.3, 0.04]} />
        <meshStandardMaterial color="#a68456" metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  )
}

export function Gate() {
  const open = useGameStore((state) => state.gateOpen)
  const left = useRef<Group>(null)
  const right = useRef<Group>(null)
  const amount = useRef(0)

  useFrame((_, delta) => {
    amount.current += ((open ? 1 : 0) - amount.current) * Math.min(1, delta * 1.6)
    const slide = amount.current * 1.5
    if (left.current) left.current.position.x = -(DOOR_WIDTH / 2) - slide
    if (right.current) right.current.position.x = DOOR_WIDTH / 2 + slide
  })

  return (
    <group position={[0, 0, LAYOUT.gate.z]}>
      <group ref={left}>
        <DoorLeaf />
      </group>
      <group ref={right}>
        <DoorLeaf />
      </group>
      {open ? null : (
        <RigidBody type="fixed" colliders={false} position={[0, 2.15, LAYOUT.gate.z]}>
          <CuboidCollider position={[-(DOOR_WIDTH / 2), 0, 0]} args={[DOOR_WIDTH / 2, 2.15, 0.12]} />
          <CuboidCollider position={[DOOR_WIDTH / 2, 0, 0]} args={[DOOR_WIDTH / 2, 2.15, 0.12]} />
        </RigidBody>
      )}
    </group>
  )
}
