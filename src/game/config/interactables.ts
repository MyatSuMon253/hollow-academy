import type { InteractableDefinition } from '../interaction/types'

export const INTERACTION = {
  originHeight: 1.15,
  losPadding: 0.12,
} as const

export const INTERACTABLES: readonly InteractableDefinition[] = [
  {
    id: 'courtyard-symbol',
    kind: 'inspect',
    label: 'Courtyard symbol',
    prompt: 'Inspect the unusual symbol',
    radius: 2.3,
    title: 'Split Bell Mark',
    focusHeight: 0.9,
    body: 'A bell is cut into the courtyard stone, split by a vertical line. The groove is newer than the path around it.',
  },
  {
    id: 'academy-caretaker',
    kind: 'npc',
    label: 'Academy caretaker',
    prompt: 'Talk to the caretaker',
    radius: 2.5,
    title: 'Caretaker',
    focusHeight: 1.45,
    dialogue: [
      {
        speaker: 'Caretaker',
        text: 'You found the mark, then. Students are told it is only a drain cover.',
      },
      {
        speaker: 'Caretaker',
        text: 'The west library still keeps the last record of the buried bell. The door is unlocked. The archive behind it is not.',
      },
      {
        speaker: 'Caretaker',
        text: 'If you mean to follow this, read the record first. The rest of the academy prefers that bell forgotten.',
      },
    ],
  },
  {
    id: 'library-door',
    kind: 'door',
    label: 'Library door',
    prompt: 'Open the library door',
    radius: 2.3,
    title: 'West Library',
    focusHeight: 1.35,
    locked: false,
    unlockedPrompt: 'Open the library door',
  },
  {
    id: 'library-record',
    kind: 'book',
    label: 'Old record',
    prompt: 'Read the old record',
    radius: 2.2,
    title: 'Record of the Third Bell',
    focusHeight: 0.95,
    pages: [
      'After the third bell rang with no hand on the rope, the founders lowered it beneath the academy and sealed the stair.',
      'The record ends with a note: the true order is cut behind the north shelf, where the mortar never dried.',
    ],
  },
  {
    id: 'library-inscription',
    kind: 'inspect',
    label: 'Hidden inscription',
    prompt: 'Read the hidden inscription',
    radius: 2.2,
    title: 'Loose Shelf Inscription',
    focusHeight: 1.3,
    body: 'Behind the shelf the stone reads: Moon, then Bell, then Eye. The archive answers only in that order.',
  },
  {
    id: 'clue-token',
    kind: 'clue',
    label: 'Courtyard token',
    prompt: 'Take the brass token',
    radius: 2.0,
    title: 'Brass token',
    focusHeight: 0.9,
    clue: {
      id: 'clue-token',
      title: 'Brass token',
      text: 'One face shows a moon. The rim is stamped with a single stroke, as if it must come first.',
    },
  },
  {
    id: 'clue-slip',
    kind: 'clue',
    label: 'Library slip',
    prompt: 'Take the library slip',
    radius: 2.0,
    title: 'Library slip',
    focusHeight: 0.9,
    clue: {
      id: 'clue-slip',
      title: 'Library slip',
      text: 'A catalog slip marked with a bell and the number two.',
    },
  },
  {
    id: 'clue-seal',
    kind: 'clue',
    label: 'Archive seal',
    prompt: 'Take the archive seal',
    radius: 2.0,
    title: 'Archive seal',
    focusHeight: 0.85,
    clue: {
      id: 'clue-seal',
      title: 'Archive seal',
      text: 'A wax seal pressed with an eye. The back is marked with three strokes.',
    },
  },
  {
    id: 'archive-puzzle',
    kind: 'puzzle',
    label: 'Seal pedestal',
    prompt: 'Set the archive seals',
    radius: 2.2,
    title: 'Archive Seals',
    focusHeight: 1.0,
    puzzle: {
      id: 'archive-symbols',
      symbols: ['moon', 'bell', 'eye', 'key'],
      solution: ['moon', 'bell', 'eye'],
    },
  },
  {
    id: 'hidden-archive-door',
    kind: 'door',
    label: 'Hidden Archive door',
    prompt: 'Try the archive door',
    radius: 2.3,
    title: 'Hidden Archive',
    focusHeight: 1.4,
    locked: true,
    lockedPrompt: 'Try the locked archive door',
    unlockedPrompt: 'Open the Hidden Archive',
    body: 'The archive door is locked. Three empty seal sockets wait above the handle.',
  },
  {
    id: 'archive-secret',
    kind: 'inspect',
    label: 'Archive lectern',
    prompt: 'Inspect the lectern',
    radius: 2.2,
    title: 'The Bell Beneath',
    focusHeight: 1.05,
    body: 'A cracked handbell rests on the lectern. The note beneath it reads: "It rang once from below. If it rings again, do not answer."',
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
