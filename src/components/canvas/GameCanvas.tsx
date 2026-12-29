import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense, useEffect } from 'react'
import { ACESFilmicToneMapping, PCFSoftShadowMap } from 'three'
import { useGameStore } from '../../game/store'
import { requestLookLock } from '../ui/look'
import { Atmosphere } from './Atmosphere'
import { Elowen } from './Elowen'
import { FollowCamera } from './FollowCamera'
import { Furnishings } from './Furnishings'
import { Gate } from './Gate'
import { Hall } from './Hall'
import { Lights } from './Lights'
import { Player } from './Player'
import { Sanctum } from './Sanctum'
import { Sigils } from './Sigils'

function WorldReady() {
  const setWorldReady = useGameStore((state) => state.setWorldReady)
  useEffect(() => {
    setWorldReady(true)
    return () => setWorldReady(false)
  }, [setWorldReady])
  return null
}

function onPointerDown(): void {
  const state = useGameStore.getState()
  const modal = Boolean(
    state.dialogueNodeId ||
      state.examine ||
      state.placementOpen ||
      state.questLogOpen ||
      state.inventoryOpen ||
      (state.crossedThreshold && !state.completionDismissed),
  )
  if (state.phase === 'playing' && !modal) requestLookLock()
}

export function GameCanvas() {
  const session = useGameStore((state) => state.session)

  return (
    <div className="viewport">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ fov: 46, near: 0.08, far: 80, position: [0, 2.4, 14] }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onPointerDown={onPointerDown}
        onCreated={({ gl }) => {
          gl.toneMapping = ACESFilmicToneMapping
          gl.toneMappingExposure = 1.02
          gl.shadowMap.type = PCFSoftShadowMap
        }}
      >
        <color attach="background" args={['#0b0d12']} />
        <fog attach="fog" args={['#0b0d12', 12, 36]} />
        <Suspense fallback={null}>
          <Physics key={session} gravity={[0, -18, 0]} timeStep={1 / 60}>
            <WorldReady />
            <Lights />
            <Hall />
            <Furnishings />
            <Gate />
            <Sanctum />
            <Sigils />
            <Elowen />
            <Player />
            <FollowCamera />
          </Physics>
        </Suspense>
        <Atmosphere />
      </Canvas>
    </div>
  )
}
