import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import type { Mesh } from 'three'
import { InteractableDoor } from '../interaction/InteractableDoor'
import { InteractableObject } from '../interaction/InteractableObject'
import { LazyGlb } from '../assets/LazyGlb'
import { boxGeometry, stoneMaterial } from '../shared/kit'

function SymbolMark() {
  const ring = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    if (!ring.current) return
    const pulse = 0.28 + Math.sin(clock.elapsedTime * 1.6) * 0.12
    const material = ring.current.material
    if ('emissiveIntensity' in material) material.emissiveIntensity = pulse
  })
  return (
    <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
      <ringGeometry args={[0.28, 0.46, 20]} />
      <meshStandardMaterial color="#c4a574" emissive="#c4a574" emissiveIntensity={0.35} />
    </mesh>
  )
}

function Wall({
  position,
  size,
  color = '#3c352f',
}: {
  position: [number, number, number]
  size: [number, number, number]
  color?: string
}) {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <mesh castShadow receiveShadow geometry={boxGeometry(...size)} material={stoneMaterial(color)} />
    </RigidBody>
  )
}

function Pedestal({ color = '#4a433c' }: { color?: string }) {
  return (
    <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.34, 0.42, 0.56, 12]} />
      <meshStandardMaterial color={color} roughness={0.86} />
    </mesh>
  )
}

export function ChapterScene() {
  return (
    <group>
      <InteractableObject id="courtyard-symbol" position={[0.15, 0, 12.7]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} receiveShadow>
          <circleGeometry args={[0.72, 24]} />
          <meshStandardMaterial color="#2a241c" roughness={0.7} />
        </mesh>
        <SymbolMark />
      </InteractableObject>

      <InteractableObject id="academy-caretaker" position={[-2.5, 0, 13.1]} collider={[0.32, 0.9, 0.32]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <capsuleGeometry args={[0.28, 0.85, 4, 10]} />
          <meshStandardMaterial color="#3d4a3a" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.62, 0]} castShadow>
          <sphereGeometry args={[0.2, 12, 10]} />
          <meshStandardMaterial color="#c2a48a" roughness={0.7} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="clue-token" position={[2.7, 0, 13.3]} hideWhenCollected>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.05, 16]} />
          <meshStandardMaterial color="#c4a574" metalness={0.4} roughness={0.35} />
        </mesh>
      </InteractableObject>

      <mesh receiveShadow position={[-15, 0.04, 12]}>
        <boxGeometry args={[10, 0.08, 8]} />
        <meshStandardMaterial color="#2c261f" roughness={0.92} />
      </mesh>
      <Wall position={[-20, 1.7, 12]} size={[0.4, 3.4, 8]} />
      <Wall position={[-15, 1.7, 16]} size={[10, 3.4, 0.4]} />
      <Wall position={[-10, 1.7, 14.45]} size={[0.4, 3.4, 3.1]} />
      <Wall position={[-10, 1.7, 9.55]} size={[0.4, 3.4, 3.1]} />
      <Wall position={[-17.95, 1.7, 8]} size={[4.1, 3.4, 0.4]} />
      <Wall position={[-12.05, 1.7, 8]} size={[4.1, 3.4, 0.4]} />
      <mesh position={[-15, 3.5, 12]} receiveShadow>
        <boxGeometry args={[10.2, 0.2, 8.2]} />
        <meshStandardMaterial color="#241f1b" roughness={0.94} />
      </mesh>
      <pointLight position={[-15, 2.6, 12]} intensity={10} distance={12} color="#e7b56a" />

      <InteractableObject id="library-record" position={[-14.1, 0, 13.6]} collider={[0.4, 0.4, 0.4]}>
        <Pedestal color="#3f3832" />
        <mesh position={[0, 0.64, 0]} rotation={[-0.15, 0.2, 0]} castShadow>
          <boxGeometry args={[0.44, 0.07, 0.32]} />
          <meshStandardMaterial color="#6b3d2a" roughness={0.72} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="library-inscription" position={[-18.7, 0, 12]} collider={[0.2, 0.8, 0.7]}>
        <mesh position={[0, 1.3, 0]} castShadow>
          <boxGeometry args={[0.12, 1.1, 1.2]} />
          <meshStandardMaterial color="#5a5148" roughness={0.8} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="clue-slip" position={[-16.8, 0, 14.5]} hideWhenCollected>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.28, 0.02, 0.2]} />
          <meshStandardMaterial color="#d8c7a2" roughness={0.85} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="clue-seal" position={[-12.8, 0, 9.3]} hideWhenCollected>
        <mesh position={[0, 0.82, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 14]} />
          <meshStandardMaterial color="#7a2f2a" roughness={0.55} />
        </mesh>
      </InteractableObject>

      <InteractableObject id="archive-puzzle" position={[-15, 0, 10.1]} collider={[0.4, 0.5, 0.4]}>
        <Pedestal />
        <mesh position={[0, 0.68, 0]} castShadow>
          <boxGeometry args={[0.7, 0.12, 0.28]} />
          <meshStandardMaterial color="#c4a574" metalness={0.3} roughness={0.4} />
        </mesh>
      </InteractableObject>

      <mesh receiveShadow position={[-15, 0.04, 5.4]}>
        <boxGeometry args={[8, 0.08, 5.2]} />
        <meshStandardMaterial color="#241f1c" roughness={0.94} />
      </mesh>
      <Wall position={[-19, 1.7, 5.4]} size={[0.4, 3.4, 5.2]} />
      <Wall position={[-11, 1.7, 5.4]} size={[0.4, 3.4, 5.2]} />
      <Wall position={[-15, 1.7, 2.8]} size={[8, 3.4, 0.4]} />
      <mesh position={[-15, 3.5, 5.4]}>
        <boxGeometry args={[8.2, 0.2, 5.4]} />
        <meshStandardMaterial color="#1c1814" roughness={0.95} />
      </mesh>
      <pointLight position={[-15, 2.4, 5.2]} intensity={7} distance={9} color="#d7a15a" />

      <LazyGlb id="library-shelf" position={[-18.4, 0, 14.6]} />
      <InteractableDoor id="hidden-archive-door" position={[-15.7, 0, 8]} />

      <InteractableObject id="archive-secret" position={[-15, 0, 4.1]} collider={[0.45, 0.55, 0.4]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.9, 1.1, 0.7]} />
          <meshStandardMaterial color="#3a2f28" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.16, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 0.18, 12]} />
          <meshStandardMaterial color="#c4a574" metalness={0.45} roughness={0.32} />
        </mesh>
      </InteractableObject>
    </group>
  )
}
