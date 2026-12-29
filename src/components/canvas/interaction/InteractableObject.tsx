import { CuboidCollider, RigidBody, type RapierRigidBody } from '@react-three/rapier'
import { useEffect, useRef, type ReactNode } from 'react'
import { Vector3, type Group } from 'three'
import { getInteractable } from '../../../game/config/interactables'
import { registerInteractable } from '../../../game/interaction/registry'
import { useInteractionStore } from '../../../game/interaction/store'

const WORLD = new Vector3()

interface InteractableObjectProps {
  id?: string
  position: [number, number, number]
  collider?: [number, number, number]
  hideWhenCollected?: boolean
  children: ReactNode
}

export function InteractableObject({
  id,
  position,
  collider,
  hideWhenCollected = false,
  children,
}: InteractableObjectProps) {
  const group = useRef<Group>(null)
  const body = useRef<RapierRigidBody>(null)
  const collected = useInteractionStore((state) =>
    Boolean(id && hideWhenCollected && state.collectedIds.includes(id)),
  )

  useEffect(() => {
    if (!id || collected) return
    const definition = getInteractable(id)
    return registerInteractable({
      definition,
      getPose: () => {
        const object = group.current
        if (!object) return { x: position[0], y: position[1], z: position[2] }
        object.getWorldPosition(WORLD)
        return { x: WORLD.x, y: WORLD.y, z: WORLD.z }
      },
      get colliderHandle() {
        return body.current?.collider(0)?.handle
      },
      hideWhenCollected,
    })
  }, [collected, hideWhenCollected, id, position])

  if (collected) return null

  const content = (
    <group ref={group} position={position} name={id ?? 'decorative'}>
      {children}
    </group>
  )

  if (!collider) return content

  return (
    <RigidBody ref={body} type="fixed" colliders={false} position={position}>
      <CuboidCollider args={collider} position={[0, collider[1], 0]} />
      <group ref={group} name={id ?? 'decorative'}>
        {children}
      </group>
    </RigidBody>
  )
}
