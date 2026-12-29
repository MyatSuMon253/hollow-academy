import type { InteractionEvent } from '../interaction/types'

export interface QuestTrigger {
  type: string
  interactableId?: string
  clueId?: string
  puzzleId?: string
  count?: number
}

export interface JournalEntry {
  id: string
  title: string
  text: string
}

export interface QuestObjective {
  id: string
  title: string
  detail: string
  trigger: QuestTrigger
  journal?: JournalEntry
  unlockDoor?: string
}

export interface QuestDefinition {
  id: string
  chapter: string
  title: string
  summary: string
  objectives: readonly QuestObjective[]
  completeJournal: JournalEntry
}

export interface QuestNotice {
  title: string
  text: string
}

export interface QuestProgress {
  questId: string
  objectiveIndex: number
  completedObjectiveIds: string[]
  clueIds: string[]
  flags: string[]
  journal: JournalEntry[]
  completed: boolean
}

export type QuestEvent = InteractionEvent
