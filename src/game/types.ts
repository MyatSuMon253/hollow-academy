export type GamePhase = 'menu' | 'playing' | 'paused'

export type ItemId = 'sigil-ash' | 'sigil-moon' | 'sigil-key'

export type ObjectiveId =
  | 'speak-elowen'
  | 'find-ash'
  | 'find-moon'
  | 'find-key'
  | 'open-gate'
  | 'cross'
  | 'read-letter'
  | 'read-plaque'

export type FlagId = 'met_elowen' | 'heard_hint' | 'read_inscription'

export interface ItemDef {
  id: ItemId
  name: string
  description: string
}

export interface ObjectiveDef {
  id: ObjectiveId
  label: string
}

export interface QuestDef {
  id: string
  title: string
  summary: string
  optional?: boolean
  objectives: ObjectiveDef[]
}

export interface DialogueChoice {
  text: string
  next: string | null
  effects?: GameEffect[]
}

export interface DialogueNode {
  id: string
  speaker: string
  text: string
  choices?: DialogueChoice[]
  next?: string | null
  effects?: GameEffect[]
}

export type GameEffect =
  | { type: 'flag'; flag: FlagId }
  | { type: 'objective'; id: ObjectiveId }
  | { type: 'notify'; message: string }

export interface InteractionDef {
  id: string
  position: readonly [number, number, number]
  radius: number
  maxHeightDelta: number
}

export interface Prompt {
  id: string
  label: string
}

export interface ExamineText {
  title: string
  body: string
}

export interface GameSnapshot {
  flags: Readonly<Record<FlagId, boolean>>
  inventory: readonly ItemId[]
  placed: readonly [ItemId | null, ItemId | null, ItemId | null]
  objectivesDone: readonly ObjectiveId[]
  gateOpen: boolean
  collected: readonly ItemId[]
}
