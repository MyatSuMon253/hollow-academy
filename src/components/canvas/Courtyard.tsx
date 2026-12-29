import { useLayoutEffect, useMemo, useRef } from 'react'
import { InstancedMesh, Object3D } from 'three'
import { RigidBody } from '@react-three/rapier'
import { useGameStore } from '../../game/store'
import { LazyGlb } from './assets/LazyGlb'
import { boxGeometry, stoneMaterial } from './shared/kit'

function Wall({ length }: { length: number }) {
  return (
    <>
      <mesh position-y={1.35} castShadow receiveShadow geometry={boxGeometry(length, 2.7, 0.45)} material={stoneMaterial('#484344', 1)} />
      <mesh position-y={2.78} castShadow geometry={boxGeometry(length, 0.16, 0.58)} material={stoneMaterial('#756456', 1)} />
    </>
  )
}

function PathMarks() {
  const mesh = useRef<InstancedMesh>(null)
  const geometry = useMemo(() => boxGeometry(3.6, 0.002, 0.025), [])
  const material = useMemo(() => stoneMaterial('#171519', 1), [])

  useLayoutEffect(() => {
    const dummy = new Object3D()
    for (let i = 0; i < 14; i++) {
      dummy.position.set(0, 0.061, 8.5 + i)
      dummy.updateMatrix()
      mesh.current?.setMatrixAt(i, dummy.matrix)
    }
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true
      mesh.current.computeBoundingSphere()
    }
  }, [])

  return <instancedMesh ref={mesh} args={[geometry, material, 14]} frustumCulled />
}

export function Courtyard() {
  const lamps = useGameStore((state) => state.settings.lamps)
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        {[-1, 1].map((side) => (
          <group key={side}>
            <group position={[0, 0, side * 24]}>
              <Wall length={48} />
            </group>
            <group position={[side * 24, 0, 0]} rotation-y={Math.PI / 2}>
              <Wall length={48} />
            </group>
            <group position={[side * 5, 0, 14]} rotation-y={Math.PI / 2}>
              <Wall length={6} />
            </group>
            <group position={[side * 3.75, 0, 17]}>
              <Wall length={2.95} />
            </group>
            <mesh position={[side * 5, 1.56, 11]} castShadow geometry={boxGeometry(0.8, 3.12, 0.8)} material={stoneMaterial('#615447')} />
            <mesh position={[side * 5, 3.42, 11]}>
              <octahedronGeometry args={[0.33]} />
              <meshStandardMaterial emissive="#ffc783" emissiveIntensity={lamps ? 2 : 0} />
            </mesh>
          </group>
        ))}
      </RigidBody>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 1.65, 0.061, 15]}
          geometry={boxGeometry(0.035, 0.002, 14)}
          material={stoneMaterial('#b29c75', 1)}
        />
      ))}
      <PathMarks />
      <LazyGlb id="courtyard-urn" position={[-3.4, 0, 10.4]} />
    </group>
  )
}
