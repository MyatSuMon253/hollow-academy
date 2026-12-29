import { useFrame } from '@react-three/fiber'
import { CapsuleCollider, RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import type { Group } from 'three'
import { NPC_POSITION } from '../../game/config/world'
import { useGameStore } from '../../game/store'

export function Elowen() {
  const met = useGameStore((state) => state.flags.met_elowen)
  const bob = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!bob.current) return
    bob.current.position.y = Math.sin(clock.elapsedTime * 1.3) * 0.03
  })

  return (
    <group position={NPC_POSITION}>
      <RigidBody type="fixed" colliders={false} position={[NPC_POSITION[0], 0.85, NPC_POSITION[2]]}>
        <CapsuleCollider args={[0.4, 0.32]} />
      </RigidBody>
      <group ref={bob} rotation={[0, 0.7, 0]}>
        <mesh position={[0, 0.78, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.4, 0.95, 12]} />
          <meshStandardMaterial color="#1e3436" roughness={0.86} />
        </mesh>
        <mesh position={[0, 1.4, 0]} castShadow>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#2a3334" roughness={0.8} />
        </mesh>
        <mesh position={[0.28, 0.95, 0.12]}>
          <boxGeometry args={[0.08, 0.16, 0.08]} />
          <meshStandardMaterial color="#c9843a" emissive="#ff9a3c" emissiveIntensity={0.8} />
        </mesh>
        <pointLight position={[0.28, 1.05, 0.12]} color="#ffb15a" intensity={1.6} distance={6.5} decay={2} />
        {met ? null : (
          <mesh position={[0, 1.85, 0]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshStandardMaterial color="#e6c27a" emissive="#e6c27a" emissiveIntensity={1} />
          </mesh>
        )}
      </group>
    </group>
  )
}
