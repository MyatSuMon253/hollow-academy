import { RITE_ORDER } from '../config/items'
import type { ItemId } from '../types'

export type RiteResult = 'incomplete' | 'wrong' | 'correct'

export function evaluateRite(slots: readonly (ItemId | null)[]): RiteResult {
  if (slots.length !== RITE_ORDER.length || slots.some((slot) => slot == null)) {
    return 'incomplete'
  }
  const correct = slots.every((slot, index) => slot === RITE_ORDER[index])
  return correct ? 'correct' : 'wrong'
}
