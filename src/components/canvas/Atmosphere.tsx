import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Points } from 'three'

export function Atmosphere() {
  const points = useRef<Points>(null)
  const geometry = useMemo(() => {
    const geo = new BufferGeometry()
    const count = 160
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = 0.4 + Math.random() * 6.5
      positions[i * 3 + 2] = -12 + Math.random() * 26
    }
    geo.setAttribute('position', new BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    const attribute = geometry.getAttribute('position')
    if (!(attribute instanceof BufferAttribute)) return
    for (let i = 0; i < attribute.count; i += 1) {
      const y = attribute.getY(i) + delta * 0.08
      attribute.setY(i, y > 7 ? 0.4 : y)
    }
    attribute.needsUpdate = true
    if (points.current) points.current.rotation.y += delta * 0.01
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#d9d0c2" size={0.025} transparent opacity={0.35} depthWrite={false} />
    </points>
  )
}
