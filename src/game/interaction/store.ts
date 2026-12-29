import { create } from 'zustand'
import { INTERACTABLES } from '../config/interactables'
import { useQuestStore } from '../quest/store'
import type {
  ClueRecord,
  DialogueView,
  DoorState,
  InspectionView,
  PuzzleView,
} from './types'

interface InteractionState {
  promptId: string | null
  promptText: string | null
  inspection: InspectionView | null
  dialogue: DialogueView | null
  puzzle: PuzzleView | null
  clues: ClueRecord[]
  doors: Record<string, DoorState>
  collectedIds: string[]
  setPrompt: (id: string | null, text: string | null) => void
  openInspection: (view: InspectionView) => void
  setInspectionPage: (page: number) => void
  closeInspection: () => void
  openDialogue: (view: DialogueView) => void
  advanceDialogue: () => void
  closeDialogue: () => void
  openPuzzle: (view: PuzzleView) => void
  setPuzzleGuess: (guess: string[]) => void
  closePuzzle: () => void
  collectClue: (clue: ClueRecord, interactableId: string) => void
  setDoor: (id: string, patch: Partial<DoorState>) => void
  hydrate: (save: { clues: ClueRecord[]; collectedIds: string[]; doors: Record<string, DoorState> }) => void
  reset: () => void
}

function initialDoors() {
  const doors: Record<string, DoorState> = {}
  for (const definition of INTERACTABLES) {
    if (definition.kind === 'door') {
      doors[definition.id] = { locked: Boolean(definition.locked), open: false }
    }
  }
  return doors
}

const empty = {
  promptId: null,
  promptText: null,
  inspection: null,
  dialogue: null,
  puzzle: null,
  clues: [] as ClueRecord[],
  collectedIds: [] as string[],
}

export const useInteractionStore = create<InteractionState>((set) => ({
  ...empty,
  doors: initialDoors(),
  setPrompt: (promptId, promptText) =>
    set((state) =>
      state.promptId === promptId && state.promptText === promptText
        ? state
        : { promptId, promptText },
    ),
  openInspection: (inspection) => set({ inspection, dialogue: null, puzzle: null, promptId: null, promptText: null }),
  setInspectionPage: (page) =>
    set((state) => (state.inspection ? { inspection: { ...state.inspection, page } } : state)),
  closeInspection: () => set({ inspection: null }),
  openDialogue: (dialogue) => set({ dialogue, inspection: null, puzzle: null, promptId: null, promptText: null }),
  advanceDialogue: () =>
    set((state) => {
      if (!state.dialogue) return state
      const index = state.dialogue.index + 1
      if (index >= state.dialogue.lines.length) return { dialogue: null }
      return { dialogue: { ...state.dialogue, index } }
    }),
  closeDialogue: () => set({ dialogue: null }),
  openPuzzle: (puzzle) => set({ puzzle, inspection: null, dialogue: null, promptId: null, promptText: null }),
  setPuzzleGuess: (guess) =>
    set((state) => (state.puzzle ? { puzzle: { ...state.puzzle, guess } } : state)),
  closePuzzle: () => set({ puzzle: null }),
  collectClue: (clue, interactableId) =>
    set((state) => ({
      clues: state.clues.some((entry) => entry.id === clue.id) ? state.clues : [...state.clues, clue],
      collectedIds: state.collectedIds.includes(interactableId)
        ? state.collectedIds
        : [...state.collectedIds, interactableId],
    })),
  setDoor: (id, patch) =>
    set((state) => ({
      doors: { ...state.doors, [id]: { ...state.doors[id], ...patch } },
    })),
  hydrate: ({ clues, collectedIds, doors }) =>
    set({
      ...empty,
      clues,
      collectedIds,
      doors: { ...initialDoors(), ...doors },
    }),
  reset: () => set({ ...empty, doors: initialDoors() }),
}))

export function interactionBusy() {
  const state = useInteractionStore.getState()
  return Boolean(
    state.inspection ||
    state.dialogue ||
    state.puzzle ||
    useQuestStore.getState().journalOpen,
  )
}
