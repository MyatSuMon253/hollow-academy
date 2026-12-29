import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { runtime } from '../../game/runtime'

export function CharacterModel() {
  const leftLeg = useRef<Group>(null)
  const rightLeg = useRef<Group>(null)
  const cycle = useRef(0)

  useFrame((_, delta) => {
    const moving = runtime.speed > 0.35 && runtime.grounded
    cycle.current += delta * (moving ? 9 : 1.4)
    const swing = moving ? Math.sin(cycle.current) * 0.55 : 0
    if (leftLeg.current) leftLeg.current.rotation.x = swing
    if (rightLeg.current) rightLeg.current.rotation.x = -swing
  })

  return (
    <group>
      <group ref={leftLeg} position={[-0.12, 0.42, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.12, 0.42, 0.12]} />
          <meshStandardMaterial color="#1c1e22" roughness={0.85} />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.12, 0.42, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.12, 0.42, 0.12]} />
          <meshStandardMaterial color="#1c1e22" roughness={0.85} />
        </mesh>
      </group>
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.36, 0.92, 12]} />
        <meshStandardMaterial color="#2c3136" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#24282c" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.46, -0.1]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#0c0d0f" roughness={1} />
      </mesh>
      <mesh position={[0, 1.05, -0.22]}>
        <boxGeometry args={[0.08, 0.08, 0.04]} />
        <meshStandardMaterial color="#a68456" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}
