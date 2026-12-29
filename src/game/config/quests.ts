import type { QuestDefinition } from '../quest/types'

export const CHAPTER_01: QuestDefinition = {
  id: 'chapter-01',
  chapter: 'Chapter 01',
  title: 'The Bell Beneath the Academy',
  summary: 'A courtyard mark, a sealed library record, and a bell that should not still be ringing.',
  objectives: [
    {
      id: 'discover-symbol',
      title: 'Discover the courtyard symbol',
      detail: 'Inspect the unusual mark near the academy path.',
      trigger: { type: 'inspect', interactableId: 'courtyard-symbol' },
      journal: {
        id: 'journal-symbol',
        title: 'The courtyard mark',
        text: 'A bell is cut into the stone, split by a vertical line. The cut is newer than the path around it.',
      },
    },
    {
      id: 'talk-caretaker',
      title: 'Talk to the academy caretaker',
      detail: 'Ask the caretaker about the mark and the sealed rooms.',
      trigger: { type: 'npc:talk', interactableId: 'academy-caretaker' },
      journal: {
        id: 'journal-caretaker',
        title: 'The caretaker\'s warning',
        text: 'The caretaker says the west library still holds the last record of the buried bell, if the door will open.',
      },
    },
    {
      id: 'read-record',
      title: 'Find the old library record',
      detail: 'Enter the west library and read the old record.',
      trigger: { type: 'book:read', interactableId: 'library-record' },
      journal: {
        id: 'journal-record',
        title: 'Record of the third bell',
        text: 'The library record says the bell was lowered beneath the academy after it rang without a hand on the rope.',
      },
    },
    {
      id: 'read-inscription',
      title: 'Investigate the hidden inscription',
      detail: 'Search the library for the inscription named in the record.',
      trigger: { type: 'inspect', interactableId: 'library-inscription' },
      journal: {
        id: 'journal-inscription',
        title: 'Hidden inscription',
        text: 'Behind a loose shelf, the stone reads: Moon, then Bell, then Eye. The archive answers only in that order.',
      },
    },
    {
      id: 'collect-clues',
      title: 'Collect the three clues',
      detail: 'Gather the courtyard token, the library slip, and the archive seal.',
      trigger: { type: 'clue:collected', count: 3 },
      journal: {
        id: 'journal-clues',
        title: 'Three recovered clues',
        text: 'The token, slip, and seal all repeat the same order: Moon, Bell, Eye.',
      },
    },
    {
      id: 'solve-puzzle',
      title: 'Solve the symbol puzzle',
      detail: 'Set the library seals in the order given by the inscription and clues.',
      trigger: { type: 'puzzle:solved', puzzleId: 'archive-symbols' },
      journal: {
        id: 'journal-puzzle',
        title: 'The seals answer',
        text: 'Moon, Bell, Eye. The Hidden Archive lock turns.',
      },
      unlockDoor: 'hidden-archive-door',
    },
    {
      id: 'unlock-archive',
      title: 'Unlock the Hidden Archive',
      detail: 'Open the archive door behind the library.',
      trigger: { type: 'door:opened', interactableId: 'hidden-archive-door' },
      journal: {
        id: 'journal-archive',
        title: 'Hidden Archive',
        text: 'The archive is a narrow stone room. Dust covers a lectern that was never meant for students.',
      },
    },
    {
      id: 'final-secret',
      title: 'Discover the chapter\'s secret',
      detail: 'Inspect the lectern in the Hidden Archive.',
      trigger: { type: 'inspect', interactableId: 'archive-secret' },
    },
  ],
  completeJournal: {
    id: 'journal-secret',
    title: 'The bell beneath',
    text: 'The lectern holds a cracked handbell and a note: "It rang once from below. If it rings again, do not answer."',
  },
}

export const CHAPTER_CLUE_IDS = ['clue-token', 'clue-slip', 'clue-seal'] as const
