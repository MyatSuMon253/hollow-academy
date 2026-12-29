import { create } from 'zustand'
import { CHAPTER_01 } from '../config/quests'
import { applyQuestEvent, createQuestProgress, currentObjective } from './engine'
import type { QuestDefinition, QuestEvent, QuestNotice, QuestProgress } from './types'

interface QuestState {
  definition: QuestDefinition
  progress: QuestProgress
  journalOpen: boolean
  notice: QuestNotice | null
  start: (definition?: QuestDefinition) => void
  handle: (event: QuestEvent) => { unlockDoor?: string }
  toggleJournal: () => void
  closeJournal: () => void
  clearNotice: () => void
  hydrate: (progress: QuestProgress) => void
  reset: () => void
}

export const useQuestStore = create<QuestState>((set, get) => ({
  definition: CHAPTER_01,
  progress: createQuestProgress(CHAPTER_01),
  journalOpen: false,
  notice: null,
  start: (definition = CHAPTER_01) =>
    set({
      definition,
      progress: createQuestProgress(definition),
      journalOpen: false,
      notice: { title: definition.chapter, text: definition.title },
    }),
  handle: (event) => {
    const { definition, progress } = get()
    const result = applyQuestEvent(definition, progress, event)
    const cluesChanged = result.progress.clueIds.length !== progress.clueIds.length
    if (!result.completedObjective && !cluesChanged) return {}
    const notice = result.questCompleted
      ? { title: 'Chapter complete', text: definition.title }
      : result.completedObjective
        ? { title: 'Objective complete', text: result.completedObjective.title }
        : cluesChanged
          ? { title: 'Clue collected', text: `${result.progress.clueIds.length} of 3 clues` }
          : get().notice
    set({ progress: result.progress, notice })
    return { unlockDoor: result.completedObjective?.unlockDoor }
  },
  toggleJournal: () => set((state) => ({ journalOpen: !state.journalOpen })),
  closeJournal: () => set({ journalOpen: false }),
  clearNotice: () => set({ notice: null }),
  hydrate: (progress) =>
    set({
      definition: CHAPTER_01,
      progress,
      journalOpen: false,
      notice: null,
    }),
  reset: () =>
    set({
      definition: CHAPTER_01,
      progress: createQuestProgress(CHAPTER_01),
      journalOpen: false,
      notice: null,
    }),
}))

export function activeObjective() {
  const { definition, progress } = useQuestStore.getState()
  return currentObjective(definition, progress)
}
