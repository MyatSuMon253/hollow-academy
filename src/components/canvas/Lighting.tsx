import { useGameStore } from '../../game/store'

export function Lighting() {
  const quality = useGameStore((state) => state.settings.quality)
  const lamps = useGameStore((state) => state.settings.lamps)
  const mapSize = quality === 'high' ? 2048 : 512

  return (
    <>
      <ambientLight intensity={0.16} color="#9aa4b8" />
      <hemisphereLight args={['#8ea0b8', '#1a1410', 0.38]} />
      <directionalLight
        position={[12, 18, 8]}
        intensity={1.45}
        color="#f3e4c8"
        castShadow
        shadow-mapSize={[mapSize, mapSize]}
        shadow-camera-near={2}
        shadow-camera-far={42}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.00035}
      />
      <directionalLight position={[-10, 6, -6]} intensity={0.22} color="#7f93b0" />
      <pointLight
        position={[0, 3.4, 4.4]}
        intensity={lamps ? 8 : 0}
        distance={14}
        decay={2}
        color="#e7b56a"
        castShadow={quality === 'high' && lamps}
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
