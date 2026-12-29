import { useFrame } from '@react-three/fiber'
import { useRapier } from '@react-three/rapier'
import { useRef } from 'react'
import { Vector3 } from 'three'
import { runtime } from '../../game/runtime'

const LOOK_OFFSET = 1.35
const DISTANCE = 4.35

export function FollowCamera() {
  const { rapier, world } = useRapier()
  const current = useRef(new Vector3(0, 3, 16))
  const look = useRef(new Vector3())
  const desired = useRef(new Vector3())
  const direction = useRef(new Vector3())
  const snapped = useRef(false)

  useFrame(({ camera }, delta) => {
    const yaw = runtime.yaw
    const pitch = runtime.pitch
    const horizontal = DISTANCE * Math.cos(pitch)
    look.current.set(runtime.position.x, runtime.position.y + LOOK_OFFSET, runtime.position.z)
    desired.current.set(
      runtime.position.x - Math.sin(yaw) * horizontal,
      runtime.position.y + LOOK_OFFSET * 0.35 + Math.sin(pitch) * DISTANCE,
      runtime.position.z + Math.cos(yaw) * horizontal,
    )
    direction.current.copy(desired.current).sub(look.current)
    const span = direction.current.length()
    if (span > 0.2) {
      direction.current.multiplyScalar(1 / span)
      const origin = {
        x: look.current.x + direction.current.x * 0.75,
        y: look.current.y + direction.current.y * 0.75,
        z: look.current.z + direction.current.z * 0.75,
      }
      const ray = new rapier.Ray(origin, { x: direction.current.x, y: direction.current.y, z: direction.current.z })
      const hit = world.castRay(ray, Math.max(0, span - 0.75), true)
      if (hit) {
        const distance = Math.max(0.4, hit.timeOfImpact - 0.18)
        desired.current.copy(look.current).addScaledVector(direction.current, 0.75 + distance)
      }
    }
    const blend = snapped.current ? 1 - Math.exp(-7 * delta) : 1
    current.current.lerp(desired.current, blend)
    snapped.current = true
    camera.position.copy(current.current)
    camera.lookAt(look.current)
  })

  return null
}
