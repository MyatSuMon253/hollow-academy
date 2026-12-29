export type InteractableKind = 'inspect' | 'clue' | 'book' | 'door' | 'npc' | 'puzzle'

export interface DialogueLine {
  speaker: string
  text: string
}

export interface ClueRecord {
  id: string
  title: string
  text: string
}

export interface InteractableDefinition {
  id: string
  kind: InteractableKind
  label: string
  prompt: string
  radius: number
  title: string
  focusHeight: number
  body?: string
  pages?: readonly string[]
  clue?: ClueRecord
  locked?: boolean
  lockedPrompt?: string
  unlockedPrompt?: string
  dialogue?: readonly DialogueLine[]
  puzzle?: {
    id: string
    symbols: readonly string[]
    solution: readonly string[]
  }
}

export interface InteractionEvent {
  type: string
  interactableId: string
  kind: InteractableKind
  payload?: Record<string, string | number | boolean>
}

export interface InteractablePose {
  x: number
  y: number
  z: number
}

export interface RegisteredInteractable {
  definition: InteractableDefinition
  getPose: () => InteractablePose
  colliderHandle?: number
  hideWhenCollected?: boolean
}

export interface DoorState {
  locked: boolean
  open: boolean
}

export interface InspectionView {
  interactableId: string
  title: string
  body: string
  pages?: readonly string[]
  page: number
  collectable?: ClueRecord
}

export interface DialogueView {
  interactableId: string
  lines: readonly DialogueLine[]
  index: number
}

export interface PuzzleView {
  interactableId: string
  puzzleId: string
  title: string
  symbols: readonly string[]
  solution: readonly string[]
  guess: string[]
}
