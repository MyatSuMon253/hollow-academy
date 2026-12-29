import { ALTAR_SLOTS, SIGIL_MESHES } from '../../game/config/world'
import { useGameStore } from '../../game/store'
import type { ItemId } from '../../game/types'

const COLORS: Record<ItemId, string> = {
  'sigil-ash': '#e07a32',
  'sigil-moon': '#d5deee',
  'sigil-key': '#9aa0a8',
}

function Disc({ position, color, lifted = 0 }: { position: readonly [number, number, number]; color: string; lifted?: number }) {
  return (
    <group position={[position[0], position[1] + lifted, position[2]]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.045, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} metalness={0.25} roughness={0.35} />
      </mesh>
      <pointLight color={color} intensity={0.45} distance={2.4} decay={2} />
    </group>
  )
}

export function Sigils() {
  const collected = useGameStore((state) => state.collected)
  const placed = useGameStore((state) => state.placed)
  const ids: ItemId[] = ['sigil-ash', 'sigil-moon', 'sigil-key']

  return (
    <group>
      {ids.map((id) =>
        collected.includes(id) ? null : <Disc key={id} position={SIGIL_MESHES[id]} color={COLORS[id]} />,
      )}
      {placed.map((id, index) =>
        id ? <Disc key={`${id}-slot`} position={ALTAR_SLOTS[index] ?? ALTAR_SLOTS[0]} color={COLORS[id]} /> : null,
      )}
    </group>
  )
}
