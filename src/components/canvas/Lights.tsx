import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { PointLight } from 'three'
import { useGameStore } from '../../game/store'

export function Lights() {
  const gateOpen = useGameStore((state) => state.gateOpen)
  const altar = useRef<PointLight>(null)
  const aisle = useRef<PointLight>(null)
  const sanctum = useRef<PointLight>(null)
  const lamps = useRef<Array<PointLight | null>>([])

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    if (altar.current) altar.current.intensity = 1.5 + Math.sin(t * 7.5) * 0.12
    if (aisle.current) aisle.current.intensity = 1.15 + Math.sin(t * 5.2 + 1.4) * 0.1
    lamps.current.forEach((light, index) => {
      if (!light) return
      light.intensity = 1.35 + Math.sin(t * 6 + index) * 0.08
    })
    if (sanctum.current) {
      const target = gateOpen ? 2.8 : 0.05
      sanctum.current.intensity += (target - sanctum.current.intensity) * Math.min(1, delta * 1.8)
    }
  })

  return (
    <>
      <hemisphereLight args={['#8ea0c4', '#2a211c', 0.28]} />
      <ambientLight intensity={0.05} />
      <directionalLight
        position={[8, 16, 6]}
        intensity={0.72}
        color="#c9d6ee"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={2}
        shadow-camera-far={48}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.00035}
      />
      {[8, 0, -8].map((z, index) => (
        <group key={z} position={[0, 7.4, z]}>
          <mesh>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color="#ffb15a" emissive="#ff9a3c" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.7, 6]} />
            <meshStandardMaterial color="#2a241e" />
          </mesh>
          <pointLight
            ref={(node) => {
              lamps.current[index] = node
            }}
            color="#ffb56a"
            intensity={1.35}
            distance={9}
            decay={2}
          />
        </group>
      ))}
      <pointLight ref={altar} position={[0, 2.2, -6.4]} color="#ffc48a" intensity={1.5} distance={8} decay={2} />
      <pointLight ref={aisle} position={[-6.4, 1.8, -3.4]} color="#ffb15a" intensity={1.1} distance={6} decay={2} />
      <pointLight ref={sanctum} position={[0, 3.2, -16.8]} color="#f0d7b0" intensity={0.05} distance={10} decay={2} />
    </>
  )
}
