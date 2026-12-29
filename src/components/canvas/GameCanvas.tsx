import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense, useEffect } from 'react'
import { ACESFilmicToneMapping, PCFSoftShadowMap } from 'three'
import { SCENE } from '../../game/config/scene'
import { useGameStore } from '../../game/store'
import { Academy } from './Academy'
import { Ground } from './Ground'
import { Lighting } from './Lighting'

function WorldReady() {
  const setWorldReady = useGameStore((state) => state.setWorldReady)

  useEffect(() => {
    setWorldReady(true)
    return () => setWorldReady(false)
  }, [setWorldReady])

  return null
}

export function GameCanvas() {
  const playing = useGameStore((state) => state.phase === 'playing')
  const quality = useGameStore((state) => state.settings.quality)

  return (
    <div className="viewport">
      <Canvas
        shadows
        dpr={quality === 'high' ? [1, 1.5] : 1}
        camera={{
          fov: SCENE.camera.fov,
          near: SCENE.camera.near,
          far: SCENE.camera.far,
          position: SCENE.camera.position,
        }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, camera }) => {
          gl.toneMapping = ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
          gl.shadowMap.type = PCFSoftShadowMap
          camera.lookAt(...SCENE.camera.target)
        }}
      >
        <color attach="background" args={[SCENE.background]} />
        <fog attach="fog" args={[SCENE.background, SCENE.fogNear, SCENE.fogFar]} />
        <Suspense fallback={null}>
          <Physics gravity={[0, -9.81, 0]}>
            <WorldReady />
            <Lighting />
            <Ground />
            <Academy />
          </Physics>
        </Suspense>
        <OrbitControls
          enabled={playing}
          enablePan={false}
          target={SCENE.camera.target}
          maxPolarAngle={Math.PI / 2.12}
          minDistance={8}
          maxDistance={32}
          enableDamping
        />
      </Canvas>
    </div>
  )
}
