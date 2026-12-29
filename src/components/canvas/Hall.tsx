import { DoubleSide } from 'three'
import { LAYOUT } from '../../game/config/world'
import { Solid } from './Solid'
import { getFloorMaterial, getWallMaterial } from './textures'

const COLUMN_Z = [9.4, 3.7, -1.7, -8.35] as const

function wallGaps(z0: number, z1: number, windows: readonly number[], half: number): [number, number][] {
  const gaps: [number, number][] = []
  let cursor = z0
  for (const center of [...windows].sort((a, b) => a - b)) {
    if (center - half > cursor + 0.08) gaps.push([cursor, center - half])
    cursor = Math.max(cursor, center + half)
  }
  if (z1 > cursor + 0.08) gaps.push([cursor, z1])
  return gaps
}

function Window({
  position,
  rotation,
  tint,
}: {
  position: readonly [number, number, number]
  rotation: readonly [number, number, number]
  tint: string
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 1.7, 0]}>
        <planeGeometry args={[2.05, 3.4]} />
        <meshStandardMaterial
          color={tint}
          emissive={tint}
          emissiveIntensity={0.22}
          transparent
          opacity={0.42}
          roughness={0.18}
          metalness={0.05}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 3.55, 0]}>
        <coneGeometry args={[1.02, 1.05, 4]} />
        <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={0.16} transparent opacity={0.4} side={DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.7, 0.04]}>
        <boxGeometry args={[0.07, 3.3, 0.05]} />
        <meshStandardMaterial color="#241f1b" roughness={0.72} />
      </mesh>
      <mesh position={[0, 1.7, 0.04]}>
        <boxGeometry args={[2.0, 0.07, 0.05]} />
        <meshStandardMaterial color="#241f1b" roughness={0.72} />
      </mesh>
    </group>
  )
}

function SideWall({ x, windows, inward }: { x: number; windows: readonly number[]; inward: 1 | -1 }) {
  const { minZ, maxZ, height } = LAYOUT.hall
  const wall = getWallMaterial()
  const thickness = 0.42
  const lowerTop = 2.15
  const upperBottom = 7.2
  return (
    <group>
      <Solid position={[x, lowerTop / 2, (minZ + maxZ) / 2]} size={[thickness, lowerTop, maxZ - minZ]} material={wall} />
      <Solid
        position={[x, (upperBottom + height) / 2, (minZ + maxZ) / 2]}
        size={[thickness, height - upperBottom, maxZ - minZ]}
        material={wall}
      />
      {wallGaps(minZ, maxZ, windows, 1.15).map(([start, end]) => (
        <Solid
          key={`${x}-${start}`}
          position={[x, height / 2, (start + end) / 2]}
          size={[thickness, height, end - start]}
          material={wall}
        />
      ))}
      {windows.map((z, index) => (
        <Window
          key={`${x}-${z}`}
          position={[x + inward * 0.08, 2.2, z]}
          rotation={[0, inward > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          tint={index === 1 ? '#6d5c86' : '#a56b3c'}
        />
      ))}
    </group>
  )
}

function Column({ x, z }: { x: number; z: number }) {
  return (
    <group>
      <Solid position={[x, 3.15, z]} size={[0.76, 6.3, 0.76]} color="#5c564f" castShadow />
      <mesh position={[x, 6.42, z]} castShadow>
        <boxGeometry args={[1.02, 0.26, 1.02]} />
        <meshStandardMaterial color="#7a7166" roughness={0.78} />
      </mesh>
      <mesh position={[x, 0.12, z]} receiveShadow>
        <boxGeometry args={[1.08, 0.24, 1.08]} />
        <meshStandardMaterial color="#4a453f" roughness={0.88} />
      </mesh>
    </group>
  )
}

function Gallery() {
  const gallery = LAYOUT.gallery
  const width = gallery.maxX - gallery.minX
  const depth = gallery.maxZ - gallery.minZ
  const centerX = (gallery.minX + gallery.maxX) / 2
  const centerZ = (gallery.minZ + gallery.maxZ) / 2
  const steps = 8
  const rise = gallery.top / steps
  const tread = 0.46

  return (
    <group>
      <Solid position={[centerX, gallery.top / 2, centerZ]} size={[width, gallery.top, depth]} color="#6a635c" />
      {Array.from({ length: steps }, (_, index) => {
        const top = gallery.top - rise * index
        const z = gallery.maxZ + tread / 2 + index * tread
        return <Solid key={z} position={[centerX, top / 2, z]} size={[width, top, tread]} color={index % 2 ? '#675f58' : '#5c564f'} />
      })}
      <Solid position={[gallery.minX, gallery.top + 0.32, centerZ]} size={[0.12, 0.64, depth]} color="#463f38" />
      <Solid position={[centerX, gallery.top + 0.32, gallery.minZ]} size={[width, 0.64, 0.12]} color="#463f38" />
    </group>
  )
}

export function Hall() {
  const { minX, maxX, minZ, maxZ, height } = LAYOUT.hall
  const width = maxX - minX
  const length = maxZ - minZ
  const centerZ = (minZ + maxZ) / 2
  const gate = LAYOUT.gate
  const sideWidth = width / 2 - gate.halfOpening
  const sideCenter = (width / 2 + gate.halfOpening) / 2

  return (
    <group>
      <Solid position={[0, -0.16, centerZ]} size={[width, 0.32, length]} material={getFloorMaterial()} />
      <Solid position={[0, height + 0.16, centerZ]} size={[width, 0.32, length]} color="#141210" />
      <SideWall x={minX} inward={1} windows={[8.2, 0.55, -6.7]} />
      <SideWall x={maxX} inward={-1} windows={[8.2, -0.4, -7.2]} />
      <Solid position={[0, height / 2, maxZ]} size={[width, height, 0.42]} material={getWallMaterial()} />
      <Solid position={[-sideCenter, height / 2, gate.z]} size={[sideWidth, height, 0.42]} material={getWallMaterial()} />
      <Solid position={[sideCenter, height / 2, gate.z]} size={[sideWidth, height, 0.42]} material={getWallMaterial()} />
      <Solid
        position={[0, (gate.height + height) / 2, gate.z]}
        size={[gate.halfOpening * 2, height - gate.height, 0.42]}
        material={getWallMaterial()}
      />
      {COLUMN_Z.map((z) => (
        <group key={z}>
          <Column x={-5.2} z={z} />
          <Column x={5.2} z={z} />
        </group>
      ))}
      <Gallery />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.021, 1.1]} receiveShadow>
        <planeGeometry args={[2.2, 15.5]} />
        <meshStandardMaterial color="#1b3234" roughness={0.96} />
      </mesh>
      <mesh position={[11.4, 6.15, -0.4]}>
        <sphereGeometry args={[0.62, 24, 24]} />
        <meshStandardMaterial color="#d7e0f2" emissive="#c5d2ea" emissiveIntensity={1.4} />
      </mesh>
      {[-2, 3, 8].map((z) => (
        <mesh key={z} position={[0, height - 0.08, z]}>
          <boxGeometry args={[width - 1.4, 0.16, 0.18]} />
          <meshStandardMaterial color="#3c352f" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}
