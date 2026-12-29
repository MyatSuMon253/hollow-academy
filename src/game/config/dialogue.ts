import type { DialogueNode, GameSnapshot } from '../types'

export const DIALOGUE: Record<string, DialogueNode> = {
  elowen_intro: {
    id: 'elowen_intro',
    speaker: 'Elowen Voss',
    text: 'You are late, or the hall is early. I am Elowen. I keep the lamps. I do not keep the gate.',
    choices: [
      { text: 'What is this place?', next: 'elowen_place' },
      { text: 'The gate is shut.', next: 'elowen_gate' },
      {
        text: 'I will look around.',
        next: null,
        effects: [{ type: 'flag', flag: 'heard_hint' }],
      },
    ],
  },
  elowen_place: {
    id: 'elowen_place',
    speaker: 'Elowen Voss',
    text: 'The Vestibule of Echoes. Scholars crossed here before the inner rooms would say their names back to them. Now it is the dust, the lamps, and a rite nobody finishes.',
    next: 'elowen_place_follow',
  },
  elowen_place_follow: {
    id: 'elowen_place_follow',
    speaker: 'Elowen Voss',
    text: 'If you mean to go further, the hall will have to agree. It has not agreed with anyone in a long while.',
    choices: [
      { text: 'How does the gate open?', next: 'elowen_gate' },
      { text: 'I will look around.', next: null },
    ],
  },
  elowen_gate: {
    id: 'elowen_gate',
    speaker: 'Elowen Voss',
    text: 'Three sigils. The hall hid them after the last keeper left. Ash in the cold fire, along the left aisle. A moon on the gallery, where the high window watches. A key that prefers the shadow of the entrance columns. The order is cut into the floor by the altar. Do not guess. The stone remembers a wrong vow longer than I do.',
    choices: [
      {
        text: 'I will find them.',
        next: null,
        effects: [{ type: 'flag', flag: 'heard_hint' }],
      },
    ],
  },
  elowen_return: {
    id: 'elowen_return',
    speaker: 'Elowen Voss',
    text: 'Still sealed. The lamps do not mind waiting. I mind the cold, but that is a private argument.',
    choices: [
      { text: 'Remind me of the sigils.', next: 'elowen_gate' },
      { text: 'I will keep looking.', next: null },
    ],
  },
  elowen_has_sigils: {
    id: 'elowen_has_sigils',
    speaker: 'Elowen Voss',
    text: 'You have them. All three. Stand at the altar and lay the vow in the order the floor already knows. Spent, then watchful, then the unlatching. I will not touch the stones for you.',
    choices: [{ text: 'I understand.', next: null, effects: [{ type: 'flag', flag: 'heard_hint' }] }],
  },
  elowen_open: {
    id: 'elowen_open',
    speaker: 'Elowen Voss',
    text: 'Listen. The inner landing is breathing again. Cross if you mean to. I stay with the lamps. Someone should.',
    choices: [{ text: 'Thank you, Elowen.', next: null }],
  },
}

export function resolveElowenNode(state: GameSnapshot): string {
  if (state.gateOpen) return 'elowen_open'
  const hasAll = (['sigil-ash', 'sigil-moon', 'sigil-key'] as const).every((id) => state.collected.includes(id))
  if (hasAll) return 'elowen_has_sigils'
  if (state.flags.met_elowen) return 'elowen_return'
  return 'elowen_intro'
}

export function getDialogueNode(id: string): DialogueNode | null {
  return DIALOGUE[id] ?? null
}
