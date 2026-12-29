import type { ItemId, ItemDef } from '../types'

export const ITEMS: Record<ItemId, ItemDef> = {
  'sigil-ash': {
    id: 'sigil-ash',
    name: 'Ash Sigil',
    description: 'A dark disc veined with cinder-orange. It stays warm after the fire has died.',
  },
  'sigil-moon': {
    id: 'sigil-moon',
    name: 'Moon Sigil',
    description: 'Pale stone, cold even indoors, cut with a shallow crescent.',
  },
  'sigil-key': {
    id: 'sigil-key',
    name: 'Key Sigil',
    description: 'Iron-dark and toothless. It is shaped like a key that was never meant for a lock.',
  },
}

export const ITEM_ORDER: readonly ItemId[] = ['sigil-ash', 'sigil-moon', 'sigil-key']

export const RITE_ORDER: readonly ItemId[] = ['sigil-ash', 'sigil-moon', 'sigil-key']
