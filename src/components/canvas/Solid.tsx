import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { ReactNode } from 'react'
import type { MeshStandardMaterial } from 'three'

interface SolidProps {
  position: readonly [number, number, number]
  size: readonly [number, number, number]
  rotation?: readonly [number, number, number]
  color?: string
  material?: MeshStandardMaterial
  roughness?: number
  metalness?: number
  castShadow?: boolean
  receiveShadow?: boolean
  children?: ReactNode
}

export function Solid({
  position,
  size,
  rotation = [0, 0, 0],
  color = '#6e675f',
  material,
  roughness = 0.9,
  metalness = 0.04,
  castShadow = false,
  receiveShadow = true,
  children,
}: SolidProps) {
  return (
    <RigidBody type="fixed" colliders={false} position={[position[0], position[1], position[2]]} rotation={[rotation[0], rotation[1], rotation[2]]}>
      <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} friction={1} />
      <mesh castShadow={castShadow} receiveShadow={receiveShadow} material={material}>
        <boxGeometry args={[size[0], size[1], size[2]]} />
        {material ? null : <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />}
      </mesh>
      {children}
    </RigidBody>
  )
}
