import { RigidBody } from '@react-three/rapier'

export function Ground() {
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid" position={[0, -0.3, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[72, 0.6, 72]} />
          <meshStandardMaterial color="#14110f" roughness={1} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[0, 0.03, 12]}>
        <mesh receiveShadow>
          <boxGeometry args={[3.6, 0.06, 20]} />
          <meshStandardMaterial color="#3e3936" roughness={0.96} />
        </mesh>
      </RigidBody>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[10.5, 11.1, 48]} />
        <meshStandardMaterial color="#221e1a" roughness={1} />
      </mesh>
    </group>
  )
}
