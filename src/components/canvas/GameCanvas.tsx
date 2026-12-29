import { Canvas, useThree } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense, useEffect, useLayoutEffect } from 'react'
import { ACESFilmicToneMapping, PCFSoftShadowMap } from 'three'
import { QUALITY_PRESETS } from '../../game/graphics/quality'
import { SCENE } from '../../game/config/scene'
import { useGameStore } from '../../game/store'
import { Academy } from './Academy'
import { Courtyard } from './Courtyard'
import { Ground } from './Ground'
import { ChapterScene } from './chapter/ChapterScene'
import { CheckpointTracker } from './CheckpointTracker'
import { InteractionManager } from './interaction/InteractionManager'
import { PerfProbe } from './PerfProbe'
import { SaveBridge } from './SaveBridge'
import { Lighting } from './Lighting'
import { Player } from './player/Player'
import { QuestDirector } from './quest/QuestDirector'

function MenuCamera() {
  const camera = useThree((state) => state.camera)
  useLayoutEffect(() => {
    camera.position.set(...SCENE.camera.position)
    camera.lookAt(...SCENE.camera.target)
  }, [camera])
  return null
}

function WorldReady() {
  const setWorldReady = useGameStore((state) => state.setWorldReady)

  useEffect(() => {
    setWorldReady(true)
    return () => setWorldReady(false)
  }, [setWorldReady])

  return null
}

export function GameCanvas() {
  const playing = useGameStore((state) => state.phase === 'playing' || state.phase === 'paused')
  const quality = useGameStore((state) => state.settings.quality)
  const preset = QUALITY_PRESETS[quality]

  return (
    <div className="viewport">
      <Canvas
        shadows={preset.shadows}
        dpr={preset.dpr}
        camera={{
          fov: SCENE.camera.fov,
          near: SCENE.camera.near,
          far: SCENE.camera.far,
          position: SCENE.camera.position,
        }}
        gl={{
          antialias: preset.antialias,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
          gl.shadowMap.type = PCFSoftShadowMap
          gl.shadowMap.enabled = preset.shadows
        }}
      >
        <color attach="background" args={[SCENE.background]} />
        <fog attach="fog" args={[SCENE.background, SCENE.fogNear, SCENE.fogFar]} />
        <Suspense fallback={null}>
          <Physics gravity={[0, -9.81, 0]} timeStep={1 / 60} interpolate updatePriority={-1}>
            <WorldReady />
            <PerfProbe />
            <Lighting />
            <Ground />
            <Academy />
            <Courtyard />
            <ChapterScene />
            {playing ? (
              <>
                <Player />
                <InteractionManager />
                <QuestDirector />
                <CheckpointTracker />
                <SaveBridge />
              </>
            ) : (
              <MenuCamera />
            )}
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  )
}
