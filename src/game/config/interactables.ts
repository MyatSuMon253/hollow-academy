import type { InteractableDefinition } from '../interaction/types'

export const INTERACTION = {
  originHeight: 1.15,
  losPadding: 0.12,
} as const

export const INTERACTABLES: readonly InteractableDefinition[] = [
  {
    id: 'courtyard-statue',
    kind: 'inspect',
    label: 'Founder statue',
    prompt: 'Inspect the statue',
    radius: 2.4,
    title: 'The First Warden',
    focusHeight: 1.55,
    body: 'A weathered figure in academy robes. The plaque is worn, but the last line is still readable: "Keep the hall sealed until the lamps remember their names."',
  },
  {
    id: 'courtyard-book',
    kind: 'book',
    label: 'Old book',
    prompt: 'Read the old book',
    radius: 2.1,
    title: 'Ledger of the West Stair',
    focusHeight: 0.95,
    pages: [
      'The west stair was closed after the third bell. Students were told the mortar had failed. The dust on the steps says otherwise.',
      'A folded note is pressed between the last pages. The wax seal matches the courtyard gate.',
    ],
    clue: {
      id: 'gate-seal-note',
      title: 'Gate seal note',
      text: 'If the lamps are lit, the courtyard gate will answer. Do not force the lock.',
    },
  },
  {
    id: 'courtyard-locked-door',
    kind: 'door',
    label: 'Courtyard gate',
    prompt: 'Try the gate',
    radius: 2.3,
    title: 'Courtyard Gate',
    focusHeight: 1.4,
    locked: true,
    lockedPrompt: 'Try the locked gate',
    unlockedPrompt: 'Open the gate',
    body: 'The gate is locked. A circular seal sits above the handle, cold to the touch.',
  },
  {
    id: 'courtyard-side-door',
    kind: 'door',
    label: 'Side door',
    prompt: 'Open the side door',
    radius: 2.2,
    title: 'Side Door',
    focusHeight: 1.35,
    locked: false,
    unlockedPrompt: 'Open the side door',
  },
  {
    id: 'courtyard-npc',
    kind: 'npc',
    label: 'Groundskeeper',
    prompt: 'Talk to the groundskeeper',
    radius: 2.5,
    title: 'Groundskeeper',
    focusHeight: 1.45,
    dialogue: [
      {
        speaker: 'Groundskeeper',
        text: 'You came in from the path. Most students never look at the statue twice.',
      },
      {
        speaker: 'Groundskeeper',
        text: 'There is an old book on the west pedestal. If you find a note in it, the courtyard gate may listen.',
      },
      {
        speaker: 'Groundskeeper',
        text: 'The side door is already unlocked. The gate is not. Stay on this side of the walls.',
      },
    ],
  },
  {
    id: 'courtyard-hidden-clue',
    kind: 'clue',
    label: 'Folded scrap',
    prompt: 'Take the folded scrap',
    radius: 2.7,
    title: 'Folded scrap',
    focusHeight: 0.7,
    body: 'A scrap of paper, damp from the stones.',
    clue: {
      id: 'wall-scrap',
      title: 'Wall scrap',
      text: 'The inner wall is thicker than it looks. Voices do not carry through it.',
    },
  },
]

export const INTERACTABLE_BY_ID = Object.fromEntries(
  INTERACTABLES.map((definition) => [definition.id, definition]),
) as Record<string, InteractableDefinition>

export function getInteractable(id: string) {
  const definition = INTERACTABLE_BY_ID[id]
  if (!definition) throw new Error(`Unknown interactable: ${id}`)
  return definition
}

export const INTERACTION_BINDINGS = [
  {
    on: 'clue:collected',
    clueId: 'gate-seal-note',
    unlockDoor: 'courtyard-locked-door',
  },
] as const
