import { CHAPTER_CLUE_IDS } from '../config/quests.ts'
import type {
  QuestDefinition,
  QuestEvent,
  QuestObjective,
  QuestProgress,
} from './types.ts'

export function createQuestProgress(quest: QuestDefinition): QuestProgress {
  return {
    questId: quest.id,
    objectiveIndex: 0,
    completedObjectiveIds: [],
    clueIds: [],
    flags: [],
    journal: [],
    completed: false,
  }
}

export function currentObjective(quest: QuestDefinition, progress: QuestProgress) {
  return quest.objectives[progress.objectiveIndex] ?? null
}

function flagFor(event: QuestEvent) {
  const detail = event.payload?.clueId ?? event.payload?.puzzleId ?? event.interactableId
  return `${event.type}:${detail}`
}

function matches(objective: QuestObjective, event: QuestEvent | null, clueIds: string[], flags: string[]) {
  const trigger = objective.trigger
  if (trigger.count) {
    const unique = new Set(clueIds.filter((id) => CHAPTER_CLUE_IDS.includes(id as typeof CHAPTER_CLUE_IDS[number])))
    return unique.size >= trigger.count
  }
  if (event) {
    if (trigger.type !== event.type) return false
    if (trigger.interactableId && trigger.interactableId !== event.interactableId) return false
    if (trigger.puzzleId && event.payload?.puzzleId !== trigger.puzzleId) return false
    if (trigger.clueId && event.payload?.clueId !== trigger.clueId) return false
    return true
  }
  const detail = trigger.clueId ?? trigger.puzzleId ?? trigger.interactableId
  return Boolean(detail && flags.includes(`${trigger.type}:${detail}`))
}

export function applyQuestEvent(
  quest: QuestDefinition,
  progress: QuestProgress,
  event: QuestEvent,
): { progress: QuestProgress; completedObjective: QuestObjective | null; questCompleted: boolean } {
  const clueIds =
    event.type === 'clue:collected' && typeof event.payload?.clueId === 'string'
      ? progress.clueIds.includes(event.payload.clueId)
        ? progress.clueIds
        : [...progress.clueIds, event.payload.clueId]
      : progress.clueIds

  const flags = progress.flags.includes(flagFor(event))
    ? progress.flags
    : [...progress.flags, flagFor(event)]
  let nextProgress = { ...progress, clueIds, flags }
  if (progress.completed) return { progress: nextProgress, completedObjective: null, questCompleted: false }

  let completedObjective: QuestObjective | null = null
  let questCompleted = false
  let incoming: QuestEvent | null = event

  while (true) {
    const objective = currentObjective(quest, nextProgress)
    if (!objective || !matches(objective, incoming, nextProgress.clueIds, nextProgress.flags)) break
    incoming = null
    completedObjective = objective
    const journal = objective.journal ? [...nextProgress.journal, objective.journal] : [...nextProgress.journal]
    const objectiveIndex = nextProgress.objectiveIndex + 1
    questCompleted = objectiveIndex >= quest.objectives.length
    if (questCompleted) journal.push(quest.completeJournal)
    nextProgress = {
      ...nextProgress,
      objectiveIndex,
      completedObjectiveIds: [...nextProgress.completedObjectiveIds, objective.id],
      journal,
      completed: questCompleted,
    }
  }

  return { progress: nextProgress, completedObjective, questCompleted }
}
