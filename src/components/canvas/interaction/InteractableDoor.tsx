import { CuboidCollider, RigidBody, type RapierCollider } from '@react-three/rapier'
import { useEffect, useRef } from 'react'
import type { Group } from 'three'
import { getInteractable } from '../../../game/config/interactables'
import { registerInteractable } from '../../../game/interaction/registry'
import { useInteractionStore } from '../../../game/interaction/store'

export function InteractableDoor({
  id,
  position,
  yaw = 0,
}: {
  id: string
  position: [number, number, number]
  yaw?: number
}) {
  const group = useRef<Group>(null)
  const collider = useRef<RapierCollider>(null)
  const open = useInteractionStore((state) => state.doors[id]?.open ?? false)
  const locked = useInteractionStore((state) => state.doors[id]?.locked ?? false)

  useEffect(() => {
    const definition = getInteractable(id)
    return registerInteractable({
      definition,
      getPose: () => ({ x: position[0], y: position[1], z: position[2] }),
      get colliderHandle() {
        return collider.current?.handle
      },
    })
  }, [id, position])

  useEffect(() => {
    collider.current?.setEnabled(!open)
  }, [open])

  return (
    <group position={position} rotation={[0, yaw, 0]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          ref={collider}
          args={[0.7, 1.35, 0.08]}
          position={[0.7, 1.35, 0]}
        />
      </RigidBody>
      <group ref={group} position={[0, 0, 0]} rotation={[0, open ? -1.35 : 0, 0]}>
        <mesh position={[0.7, 1.35, 0]} castShadow>
          <boxGeometry args={[1.4, 2.7, 0.12]} />
          <meshStandardMaterial color={locked ? '#3a2a22' : '#4a3428'} roughness={0.78} />
        </mesh>
        <mesh position={[1.22, 1.28, 0.08]}>
          <sphereGeometry args={[0.05, 10, 8]} />
          <meshStandardMaterial color="#c4a574" metalness={0.45} roughness={0.35} />
        </mesh>
      </group>
    </group>
  )
}
