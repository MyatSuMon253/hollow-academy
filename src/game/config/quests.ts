import type { ObjectiveId, QuestDef } from '../types'

export const QUESTS: readonly QuestDef[] = [
  {
    id: 'vestibule',
    title: 'The Vestibule of Echoes',
    summary: 'The inner gate is sealed. The hall keeps a rite, and it does not hurry.',
    objectives: [
      { id: 'speak-elowen', label: 'Speak with Elowen Voss' },
      { id: 'find-ash', label: 'Recover the Ash Sigil' },
      { id: 'find-moon', label: 'Recover the Moon Sigil' },
      { id: 'find-key', label: 'Recover the Key Sigil' },
      { id: 'open-gate', label: 'Open the inner gate' },
      { id: 'cross', label: 'Cross the threshold' },
    ],
  },
  {
    id: 'marginalia',
    title: 'Marginalia',
    summary: 'Someone left notes where the lamps do not quite reach.',
    optional: true,
    objectives: [
      { id: 'read-letter', label: 'Read the torn letter' },
      { id: 'read-plaque', label: 'Read the keeper’s plaque' },
    ],
  },
]

export const OBJECTIVE_FOR_ITEM: Record<string, ObjectiveId> = {
  'sigil-ash': 'find-ash',
  'sigil-moon': 'find-moon',
  'sigil-key': 'find-key',
}

export function currentObjectiveId(done: readonly ObjectiveId[]): ObjectiveId | null {
  const main = QUESTS[0]
  if (!main) return null
  for (const objective of main.objectives) {
    if (!done.includes(objective.id)) return objective.id
  }
  return null
}
