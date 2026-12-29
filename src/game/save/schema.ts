import type { ClueRecord, DoorState } from '../interaction/types'
import type { JournalEntry, QuestProgress } from '../quest/types'
import type { Settings } from '../types'

export const SAVE_VERSION = 1
export const SAVE_KEY = 'hollow-academy.save'
export const SETTINGS_KEY = 'hollow-academy.settings'

export type SceneId = 'courtyard' | 'library' | 'archive'

export interface Checkpoint {
  id: string
  scene: SceneId
  position: [number, number, number]
  yaw: number
}

export interface SaveGame {
  version: typeof SAVE_VERSION
  savedAt: string
  scene: SceneId
  checkpointId: string
  position: [number, number, number]
  yaw: number
  collectedIds: string[]
  clues: ClueRecord[]
  journal: JournalEntry[]
  completedQuests: string[]
  quest: QuestProgress
  unlockedLocations: SceneId[]
  doors: Record<string, DoorState>
}

export interface SavedSettings extends Settings {
  volume: number
}
