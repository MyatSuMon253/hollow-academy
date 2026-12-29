import { useMemo } from 'react'
import { LAYOUT } from '../../game/config/world'
import { Solid } from './Solid'
import { getFloorMaterial, getWallMaterial, makeInscriptionTexture } from './textures'

export function Sanctum() {
  const { minX, maxX, minZ, maxZ, height } = LAYOUT.sanctum
  const width = maxX - minX
  const length = maxZ - minZ + 0.4
  const centerZ = (minZ + maxZ) / 2 - 0.2
  const wall = getWallMaterial()
  const stele = useMemo(
    () => makeInscriptionTexture(['The inner rooms have not opened.', 'This landing keeps the vow.', 'Nothing further.']),
    [],
  )

  return (
    <group>
      <Solid position={[0, -0.16, (minZ + maxZ) / 2]} size={[width, 0.32, maxZ - minZ]} material={getFloorMaterial()} />
      <Solid position={[0, height + 0.14, (minZ + maxZ) / 2]} size={[width, 0.28, maxZ - minZ]} color="#120f0d" />
      <Solid position={[minX, height / 2, centerZ]} size={[0.36, height, length]} material={wall} />
      <Solid position={[maxX, height / 2, centerZ]} size={[0.36, height, length]} material={wall} />
      <Solid position={[0, height / 2, minZ]} size={[width, height, 0.36]} material={wall} />
      <Solid position={[0, 1.25, -19.15]} size={[1.15, 2.5, 0.28]} color="#5a534c" castShadow />
      <mesh position={[0, 1.45, -18.98]}>
        <planeGeometry args={[0.92, 1.15]} />
        <meshStandardMaterial map={stele} roughness={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -16.4]}>
        <ringGeometry args={[0.8, 1.15, 32]} />
        <meshStandardMaterial color="#a68456" metalness={0.35} roughness={0.45} />
      </mesh>
    </group>
  )
}
