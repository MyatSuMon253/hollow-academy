import { RigidBody } from '@react-three/rapier'
import { useGameStore } from '../../game/store'

function Wall({ length }: { length: number }) {
  return (
    <>
      <mesh position-y={1.35} castShadow receiveShadow>
        <boxGeometry args={[length, 2.7, 0.45]} />
        <meshStandardMaterial color="#484344" />
      </mesh>
      <mesh position-y={2.78} castShadow>
        <boxGeometry args={[length, 0.16, 0.58]} />
        <meshStandardMaterial color="#756456" />
      </mesh>
    </>
  )
}

// Open sprint lane, two inside corners for wall slides, and a closed perimeter.
export function Courtyard() {
  const lamps = useGameStore((state) => state.settings.lamps)
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        {[-1, 1].map((side) => (
          <group key={side}>
            <group position={[0, 0, side * 24]}>
              <Wall length={48} />
            </group>
            <group position={[side * 24, 0, 0]} rotation-y={Math.PI / 2}>
              <Wall length={48} />
            </group>
            <group position={[side * 5, 0, 14]} rotation-y={Math.PI / 2}>
              <Wall length={6} />
            </group>
            <group position={[side * 3.75, 0, 17]}>
              <Wall length={2.95} />
            </group>
            <mesh position={[side * 5, 1.56, 11]} castShadow>
              <boxGeometry args={[0.8, 3.12, 0.8]} />
              <meshStandardMaterial color="#615447" />
            </mesh>
            <mesh position={[side * 5, 3.42, 11]}>
              <octahedronGeometry args={[0.33]} />
              <meshStandardMaterial emissive="#ffc783" emissiveIntensity={lamps ? 2 : 0} />
            </mesh>
          </group>
        ))}
      </RigidBody>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 1.65, 0.061, 15]}>
          <boxGeometry args={[0.035, 0.002, 14]} />
          <meshStandardMaterial color="#b29c75" />
        </mesh>
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} position={[0, 0.061, 8.5 + i]}>
          <boxGeometry args={[3.6, 0.002, 0.025]} />
          <meshStandardMaterial color="#171519" />
        </mesh>
      ))}
    </group>
  )
}
