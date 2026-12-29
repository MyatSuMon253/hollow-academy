import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { PointLight } from 'three'
import { QUALITY_PRESETS } from '../../game/graphics/quality'
import { useGameStore } from '../../game/store'

function FlickerLamp({
  position,
  base,
  distance,
  castShadow,
}: {
  position: [number, number, number]
  base: number
  distance: number
  castShadow?: boolean
}) {
  const light = useRef<PointLight>(null)
  useFrame(({ clock }) => {
    if (!light.current) return
    light.current.intensity = base * (0.92 + Math.sin(clock.elapsedTime * 7.3) * 0.08)
  })
  return (
    <pointLight
      ref={light}
      position={position}
      intensity={base}
      distance={distance}
      decay={2}
      color="#e7b56a"
      castShadow={castShadow}
    />
  )
}

export function Lighting() {
  const quality = useGameStore((state) => state.settings.quality)
  const lamps = useGameStore((state) => state.settings.lamps)
  const preset = QUALITY_PRESETS[quality]
  const mapSize = preset.shadowMapSize

  return (
    <>
      <ambientLight intensity={0.48} color="#acbcdc" />
      <hemisphereLight args={['#acc6ed', '#786554', 0.85]} />
      <directionalLight
        position={[12, 18, 8]}
        intensity={1.45}
        color="#f3e4c8"
        castShadow={preset.shadows}
        shadow-mapSize={[mapSize, mapSize]}
        shadow-camera-near={2}
        shadow-camera-far={42}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.00035}
      />
      <directionalLight position={[-10, 6, -6]} intensity={0.75} color="#7f93b0" />
      <FlickerLamp
        position={[0, 3.4, 4.4]}
        base={lamps ? 8 : 0}
        distance={14}
        castShadow={preset.pointLightShadows && lamps}
      />
      <pointLight
        position={[-6.8, 7.4, 3.2]}
        intensity={lamps ? 3.2 : 0}
        distance={10}
        decay={2}
        color="#d7a15a"
      />
    </>
  )
}
