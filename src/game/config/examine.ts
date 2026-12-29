import type { ExamineText } from '../types'

export const EXAMINE: Record<string, ExamineText> = {
  inscription: {
    title: 'The rite, cut into the floor',
    body: 'Lay first what is spent. Lay second what regards. Lay last what unlatches. The gate has no patience for a reversed vow.',
  },
  letter: {
    title: 'Torn letter',
    body: 'Elowen — if you are reading this, the rite still holds. Ash, then the watcher, then the tooth. I could not stay for the third night. The gallery is cold. Do not trust the east brazier; it eats gloves. — C.',
  },
  plaque: {
    title: 'Keeper’s plaque',
    body: 'Here the Hollow Academy kept its first vow: no gate opens for haste, and no secret for noise. — I. Maren, Keeper of Thresholds.',
  },
  stele: {
    title: 'Inner landing',
    body: 'The inner rooms have not opened. This landing keeps the vow you spoke, and nothing further. The lamps in the vestibule are still lit.',
  },
}

export const PICKUP_LINES: Record<string, string> = {
  'sigil-ash': 'A warm disc sits in the dead ash. You take the Ash Sigil.',
  'sigil-moon': 'Cold stone, left where the window can see it. You take the Moon Sigil.',
  'sigil-key': 'Iron glints in the column’s shadow. You take the Key Sigil.',
}
