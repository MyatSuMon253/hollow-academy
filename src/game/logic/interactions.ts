import { ITEMS } from '../config/items'
import { INTERACTIONS } from '../config/world'
import type { GameSnapshot, Prompt } from '../types'

const LABELS: Record<string, (state: GameSnapshot) => string | null> = {
  elowen: () => 'Speak with Elowen',
  altar: (state) => (state.gateOpen ? null : 'Approach the altar'),
  inscription: () => 'Read the rite',
  letter: (state) =>
    state.objectivesDone.includes('read-letter') ? 'Read the letter again' : 'Read the torn letter',
  plaque: (state) =>
    state.objectivesDone.includes('read-plaque') ? 'Read the plaque again' : 'Read the plaque',
  stele: () => 'Read the stele',
  'sigil-ash': (state) => (state.collected.includes('sigil-ash') ? null : `Take the ${ITEMS['sigil-ash'].name}`),
  'sigil-moon': (state) =>
    state.collected.includes('sigil-moon') ? null : `Take the ${ITEMS['sigil-moon'].name}`,
  'sigil-key': (state) => (state.collected.includes('sigil-key') ? null : `Take the ${ITEMS['sigil-key'].name}`),
}

export function nearestPrompt(
  player: readonly [number, number, number],
  state: GameSnapshot,
): Prompt | null {
  let best: Prompt | null = null
  let bestDistance = Number.POSITIVE_INFINITY

  for (const interaction of INTERACTIONS) {
    const labelOf = LABELS[interaction.id]
    if (!labelOf) continue
    const label = labelOf(state)
    if (!label) continue

    const [x, y, z] = interaction.position
    if (Math.abs(player[1] - y) > interaction.maxHeightDelta) continue
    const distance = Math.hypot(player[0] - x, player[2] - z)
    if (distance > interaction.radius || distance >= bestDistance) continue
    bestDistance = distance
    best = { id: interaction.id, label }
  }

  return best
}
