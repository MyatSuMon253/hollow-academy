import { useMemo } from 'react'
import { ALTAR } from '../../game/config/world'
import { SIGIL_MESHES } from '../../game/config/world'
import { Solid } from './Solid'
import { makeInscriptionTexture } from './textures'

export function Furnishings() {
  const rite = useMemo(() => makeInscriptionTexture(['What is spent.', 'What regards.', 'What unlatches.']), [])
  const plaque = useMemo(() => makeInscriptionTexture(['No gate opens for haste.', 'No secret for noise.', 'I. Maren, Keeper of Thresholds']), [])
  const ash = SIGIL_MESHES['sigil-ash']

  return (
    <group>
      <Solid position={[ALTAR.position[0], ALTAR.top / 2, ALTAR.position[2]]} size={[2.2, ALTAR.top, 1.2]} color="#4e4943" castShadow />
      <mesh position={[0, ALTAR.top + 0.03, ALTAR.position[2]]}>
        <boxGeometry args={[2.35, 0.06, 1.35]} />
        <meshStandardMaterial color="#a68456" metalness={0.45} roughness={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, -4.9]}>
        <planeGeometry args={[1.8, 1.15]} />
        <meshStandardMaterial map={rite} roughness={0.85} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-8.72, 1.65, 8.55]}>
        <planeGeometry args={[1.5, 0.85]} />
        <meshStandardMaterial map={plaque} roughness={0.8} />
      </mesh>
      <Solid position={[-7.25, 0.55, 1.25]} size={[0.7, 1.1, 0.55]} color="#5a3b28" />
      <mesh position={[-7.25, 1.14, 1.25]} rotation={[-0.4, 0.2, 0]}>
        <boxGeometry args={[0.42, 0.02, 0.32]} />
        <meshStandardMaterial color="#d9c7a2" roughness={0.7} />
      </mesh>
      <Brazier position={[ash[0], 0, ash[2]]} />
      <Shelf position={[-8.15, 0, 4.35]} />
      <Shelf position={[7.35, 0, -8.6]} />
      <Solid position={[-2.35, 0.24, 2.4]} size={[1.3, 0.48, 0.48]} color="#4a3428" />
      <Solid position={[2.35, 0.24, 2.4]} size={[1.3, 0.48, 0.48]} color="#4a3428" />
      <Solid position={[-2.35, 0.24, -2.1]} size={[1.3, 0.48, 0.48]} color="#4a3428" />
      <Solid position={[2.35, 0.24, -2.1]} size={[1.3, 0.48, 0.48]} color="#4a3428" />
    </group>
  )
}

function Brazier({ position }: { position: readonly [number, number, number] }) {
  return (
    <group position={position}>
      <Solid position={[0, 0.42, 0]} size={[0.72, 0.84, 0.72]} color="#3a3531" />
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.34, 0.22, 0.18, 16]} />
        <meshStandardMaterial color="#2c2926" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.98, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#c46a32" emissive="#ff7a2e" emissiveIntensity={0.7} />
      </mesh>
    </group>
  )
}

function Shelf({ position }: { position: readonly [number, number, number] }) {
  return (
    <group position={position}>
      <Solid position={[0, 1.15, 0]} size={[1.5, 2.3, 0.42]} color="#4e3424" />
      {[-0.35, 0.15, 0.65].map((y) => (
        <mesh key={y} position={[0, 1.15 + y, 0.16]}>
          <boxGeometry args={[1.2, 0.28, 0.16]} />
          <meshStandardMaterial color={y > 0 ? '#6a3b32' : '#2f3d46'} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}
