import { useMemo } from 'react'
import { MeshCollider, RigidBody } from '@react-three/rapier'
import { ExtrudeGeometry, Shape } from 'three'
import { useGameStore } from '../../game/store'
import { boxGeometry, cylinderGeometry, stoneMaterial } from './shared/kit'

const HALL_POSITION: [number, number, number] = [0, 3.3, -0.4]
const HALL_SIZE: [number, number, number] = [12, 5.6, 8]

function Stone({
  args,
  position,
  color = '#3c352f',
}: {
  args: [number, number, number]
  position: [number, number, number]
  color?: string
}) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={position}
      geometry={boxGeometry(...args)}
      material={stoneMaterial(color)}
    />
  )
}

function Column({ position }: { position: [number, number, number] }) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={position}
      geometry={cylinderGeometry(0.28, 0.34, 5.1, 12)}
      material={stoneMaterial('#4a433c', 0.78)}
    />
  )
}

function Window({ position }: { position: [number, number, number] }) {
  const lamps = useGameStore((state) => state.settings.lamps)
  return (
    <mesh position={position}>
      <boxGeometry args={[0.72, 1.2, 0.08]} />
      <meshStandardMaterial
        color="#1a120c"
        emissive="#e0b56a"
        emissiveIntensity={lamps ? 0.75 : 0.04}
        roughness={0.42}
      />
    </mesh>
  )
}

function Roof() {
  const geometry = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(-7.1, 0)
    shape.lineTo(7.1, 0)
    shape.lineTo(0, 3.2)
    shape.closePath()
    const roof = new ExtrudeGeometry(shape, { depth: 9.2, bevelEnabled: false })
    roof.translate(0, 0, -4.6)
    roof.computeVertexNormals()
    return roof
  }, [])

  return (
    <mesh geometry={geometry} position={[0, 6.1, -0.4]} castShadow receiveShadow>
      <meshStandardMaterial color="#241f1b" roughness={0.94} />
    </mesh>
  )
}

function Tower({ x }: { x: number }) {
  return (
    <group position={[x, 0, 3.15]}>
      <Stone args={[2.3, 9.2, 2.3]} position={[0, 4.8, 0]} color="#342e29" />
      <mesh castShadow position={[0, 10.1, 0]}>
        <coneGeometry args={[1.45, 1.7, 4]} />
        <meshStandardMaterial color="#221c18" roughness={0.86} />
      </mesh>
    </group>
  )
}

export function Academy() {
  const frontZ = HALL_POSITION[2] + HALL_SIZE[2] / 2

  return (
    <RigidBody type="fixed" colliders="cuboid">
      <Stone args={[18, 0.5, 14]} position={[0, 0.25, -0.2]} color="#2a251f" />
      <mesh castShadow receiveShadow position={HALL_POSITION}>
        <boxGeometry args={HALL_SIZE} />
        <meshStandardMaterial color="#3e372f" roughness={0.9} metalness={0.03} />
      </mesh>
      <Stone args={[4.8, 3.2, 6.2]} position={[-8.4, 2.1, -1.2]} color="#38322c" />
      <Stone args={[4.8, 3.2, 6.2]} position={[8.4, 2.1, -1.2]} color="#38322c" />
      <Roof />
      <Tower x={-6.8} />
      <Tower x={6.8} />

      <MeshCollider type="hull">
        {[-4.2, -1.4, 1.4, 4.2].map((x) => (
          <Column key={x} position={[x, 3.05, frontZ + 0.7]} />
        ))}
      </MeshCollider>

      <Stone args={[1.7, 2.8, 0.28]} position={[0, 1.9, frontZ + 0.08]} color="#120e0c" />
      <Stone args={[2.5, 0.28, 0.4]} position={[0, 3.45, frontZ + 0.16]} color="#a68456" />

      <Window position={[-3.2, 4.35, frontZ + 0.06]} />
      <Window position={[3.2, 4.35, frontZ + 0.06]} />
      <Window position={[-6.05, 4.15, 0.2]} />
      <Window position={[6.05, 4.15, 0.2]} />

      <Stone args={[2.9, 0.35, 0.65]} position={[0, 0.175, 7.125]} color="#4a433b" />
      <Stone args={[2.9, 0.2, 0.65]} position={[0, 0.1, 7.775]} color="#574f46" />

      <MeshCollider type="trimesh">
        <mesh position={[0, 2.35, 7.6]} castShadow>
          <torusGeometry args={[1.7, 0.16, 10, 28, Math.PI]} />
          <meshStandardMaterial color="#a68456" roughness={0.45} metalness={0.35} />
        </mesh>
      </MeshCollider>
      <Stone args={[0.42, 2.5, 0.42]} position={[-1.7, 1.25, 7.6]} color="#3a342e" />
      <Stone args={[0.42, 2.5, 0.42]} position={[1.7, 1.25, 7.6]} color="#3a342e" />
    </RigidBody>
  )
}
