import { RigidBody } from '@react-three/rapier'
import { InteractableDoor } from './InteractableDoor'
import { InteractableObject } from './InteractableObject'

function Pedestal({ color = '#4a433c' }: { color?: string }) {
  return (
    <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.38, 0.46, 0.56, 12]} />
      <meshStandardMaterial color={color} roughness={0.86} />
    </mesh>
  )
}

function Wall({
  position,
  size,
}: {
  position: [number, number, number]
  size: [number, number, number]
}) {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#3c352f" roughness={0.88} />
      </mesh>
    </RigidBody>
  )
}

export function InteractionDemo() {
  return (
    <group>
      <InteractableObject id="courtyard-statue" position={[3.4, 0, 11.2]} collider={[0.42, 1.15, 0.42]}>
        <Pedestal />
        <mesh position={[0, 1.35, 0]} castShadow>
          <capsuleGeometry args={[0.28, 0.9, 4, 10]} />
          <meshStandardMaterial color="#8d8478" roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.05, 0]} castShadow>
          <sphereGeometry args={[0.22, 12, 10]} />
          <meshStandardMaterial color="#9a9084" roughness={0.68} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="courtyard-book" position={[-3.4, 0, 11.2]} collider={[0.4, 0.4, 0.4]}>
        <Pedestal color="#3f3832" />
        <mesh position={[0, 0.64, 0]} rotation={[-0.2, 0.3, 0]} castShadow>
          <boxGeometry args={[0.42, 0.06, 0.32]} />
          <meshStandardMaterial color="#6b3d2a" roughness={0.72} />
        </mesh>
      </InteractableObject>

      <InteractableObject position={[-1.55, 0, 10.35]} collider={[0.22, 0.28, 0.22]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 0.56, 10]} />
          <meshStandardMaterial color="#5a5148" roughness={0.9} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="courtyard-npc" position={[2.15, 0, 9.55]} collider={[0.32, 0.9, 0.32]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <capsuleGeometry args={[0.28, 0.85, 4, 10]} />
          <meshStandardMaterial color="#3d4a3a" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.62, 0]} castShadow>
          <sphereGeometry args={[0.2, 12, 10]} />
          <meshStandardMaterial color="#c2a48a" roughness={0.7} />
        </mesh>
      </InteractableObject>

      <Wall position={[-4.3, 1.5, 8.35]} size={[2.6, 3, 0.4]} />
      <Wall position={[0, 1.5, 8.35]} size={[1.5, 3, 0.4]} />
      <Wall position={[4.3, 1.5, 8.35]} size={[2.6, 3, 0.4]} />
      <InteractableDoor id="courtyard-locked-door" position={[-2.3, 0, 8.35]} />
      <InteractableDoor id="courtyard-side-door" position={[1.45, 0, 8.35]} />

      {/* Behind the inner courtyard wall, so the scrap cannot be taken through stone. */}
      <InteractableObject id="courtyard-hidden-clue" position={[6.35, 0, 14]} hideWhenCollected>
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0.4]}>
          <planeGeometry args={[0.28, 0.2]} />
          <meshStandardMaterial color="#d8c7a2" roughness={0.9} />
        </mesh>
      </InteractableObject>
    </group>
  )
}
