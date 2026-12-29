import { create } from 'zustand'
import { audio } from './audio'
import { getDialogueNode, resolveElowenNode } from './config/dialogue'
import { EXAMINE, PICKUP_LINES } from './config/examine'
import { OBJECTIVE_FOR_ITEM } from './config/quests'
import { evaluateRite } from './logic/rite'
import { resetRuntime } from './runtime'
import type { DialogueNode, ExamineText, FlagId, GameEffect, GamePhase, ItemId, ObjectiveId, Prompt } from './types'

const EMPTY_FLAGS: Record<FlagId, boolean> = {
  met_elowen: false,
  heard_hint: false,
  read_inscription: false,
}

export interface GameStore {
  phase: GamePhase
  session: number
  worldReady: boolean
  flags: Record<FlagId, boolean>
  inventory: ItemId[]
  collected: ItemId[]
  placed: [ItemId | null, ItemId | null, ItemId | null]
  objectivesDone: ObjectiveId[]
  gateOpen: boolean
  crossedThreshold: boolean
  completionDismissed: boolean
  prompt: Prompt | null
  dialogueNodeId: string | null
  examine: ExamineText | null
  examineId: string | null
  placementOpen: boolean
  questLogOpen: boolean
  inventoryOpen: boolean
  notification: string | null
  notificationId: number
  zone: 'vestibule' | 'sanctum'
  setWorldReady: (ready: boolean) => void
  setZone: (zone: 'vestibule' | 'sanctum') => void
  setPrompt: (prompt: Prompt | null) => void
  startGame: () => void
  pause: () => void
  resume: () => void
  returnToTitle: () => void
  toggleQuestLog: () => void
  toggleInventory: () => void
  closePanels: () => void
  notify: (message: string) => void
  clearNotification: () => void
  interact: (id: string) => void
  advanceDialogue: (choiceIndex?: number) => void
  closeExamine: () => void
  selectForSlot: (slotIndex: number, itemId: ItemId) => void
  retrieveSigil: (slotIndex: number) => void
  confirmRite: () => void
  closePlacement: () => void
  dismissCompletion: () => void
  markThreshold: () => void
}

type PanelSlice = Pick<
  GameStore,
  'dialogueNodeId' | 'examine' | 'examineId' | 'placementOpen' | 'questLogOpen' | 'inventoryOpen'
>

function closedPanels(): PanelSlice {
  return {
    dialogueNodeId: null,
    examine: null,
    examineId: null,
    placementOpen: false,
    questLogOpen: false,
    inventoryOpen: false,
  }
}

function withObjective(done: readonly ObjectiveId[], id: ObjectiveId): ObjectiveId[] {
  return done.includes(id) ? [...done] : [...done, id]
}

function applyEffects(effects: readonly GameEffect[] | undefined): void {
  if (!effects || effects.length === 0) return
  const state = useGameStore.getState()
  let flags = state.flags
  let objectivesDone = state.objectivesDone
  for (const effect of effects) {
    if (effect.type === 'flag') flags = { ...flags, [effect.flag]: true }
    else if (effect.type === 'objective') objectivesDone = withObjective(objectivesDone, effect.id)
    else state.notify(effect.message)
  }
  useGameStore.setState({ flags, objectivesDone })
}

function leaveNode(node: DialogueNode, choiceIndex?: number): void {
  if (node.choices) {
    if (choiceIndex == null) return
    const choice = node.choices[choiceIndex]
    if (!choice) return
    applyEffects(choice.effects)
    useGameStore.setState({ dialogueNodeId: choice.next })
    return
  }
  applyEffects(node.effects)
  useGameStore.setState({ dialogueNodeId: node.next ?? null })
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'menu',
  session: 0,
  worldReady: false,
  flags: { ...EMPTY_FLAGS },
  inventory: [],
  collected: [],
  placed: [null, null, null],
  objectivesDone: [],
  gateOpen: false,
  crossedThreshold: false,
  completionDismissed: false,
  prompt: null,
  dialogueNodeId: null,
  examine: null,
  examineId: null,
  placementOpen: false,
  questLogOpen: false,
  inventoryOpen: false,
  notification: null,
  notificationId: 0,
  zone: 'vestibule',

  setWorldReady: (ready) => set({ worldReady: ready }),
  setZone: (zone) => {
    if (get().zone !== zone) set({ zone })
  },
  setPrompt: (prompt) => {
    const current = get().prompt
    if (current?.id === prompt?.id && current?.label === prompt?.label) return
    set({ prompt })
  },

  startGame: () => {
    audio.start()
    set({ phase: 'playing', ...closedPanels() })
  },

  pause: () => {
    if (get().phase !== 'playing') return
    set({ phase: 'paused' })
  },

  resume: () => {
    if (get().phase !== 'paused') return
    set({ phase: 'playing' })
  },

  returnToTitle: () => {
    resetRuntime()
    set({
      phase: 'menu',
      session: get().session + 1,
      worldReady: false,
      flags: { ...EMPTY_FLAGS },
      inventory: [],
      collected: [],
      placed: [null, null, null],
      objectivesDone: [],
      gateOpen: false,
      crossedThreshold: false,
      completionDismissed: false,
      prompt: null,
      notification: null,
      zone: 'vestibule',
      ...closedPanels(),
    })
  },

  toggleQuestLog: () => {
    const open = !get().questLogOpen
    set({
      questLogOpen: open,
      inventoryOpen: false,
      placementOpen: false,
      dialogueNodeId: null,
      examine: null,
      examineId: null,
    })
  },

  toggleInventory: () => {
    const open = !get().inventoryOpen
    set({
      inventoryOpen: open,
      questLogOpen: false,
      placementOpen: false,
      dialogueNodeId: null,
      examine: null,
      examineId: null,
    })
  },

  closePanels: () => set(closedPanels()),
  notify: (message) => set({ notification: message, notificationId: get().notificationId + 1 }),
  clearNotification: () => set({ notification: null }),

  interact: (id) => {
    const state = get()
    if (state.phase !== 'playing') return
    if (state.dialogueNodeId || state.examine || state.placementOpen) return

    if (id === 'elowen') {
      const objectivesDone = state.flags.met_elowen
        ? state.objectivesDone
        : withObjective(state.objectivesDone, 'speak-elowen')
      const dialogueNodeId = resolveElowenNode(state)
      set({
        flags: { ...state.flags, met_elowen: true },
        objectivesDone,
        dialogueNodeId,
        examine: null,
        examineId: null,
        placementOpen: false,
        questLogOpen: false,
        inventoryOpen: false,
      })
      audio.click()
      return
    }

    if (id === 'altar') {
      if (state.gateOpen) return
      audio.click()
      set({ placementOpen: true, questLogOpen: false, inventoryOpen: false })
      return
    }

    if (id === 'inscription' || id === 'letter' || id === 'plaque' || id === 'stele') {
      const text = EXAMINE[id]
      if (!text) return
      audio.click()
      let objectivesDone = state.objectivesDone
      const flags = { ...state.flags }
      if (id === 'inscription') flags.read_inscription = true
      if (id === 'letter') objectivesDone = withObjective(objectivesDone, 'read-letter')
      if (id === 'plaque') objectivesDone = withObjective(objectivesDone, 'read-plaque')
      const finishedNotes =
        objectivesDone.includes('read-letter') &&
        objectivesDone.includes('read-plaque') &&
        !(state.objectivesDone.includes('read-letter') && state.objectivesDone.includes('read-plaque'))
      set({
        examine: text,
        examineId: id,
        objectivesDone,
        flags,
        dialogueNodeId: null,
        placementOpen: false,
        questLogOpen: false,
        inventoryOpen: false,
      })
      if (finishedNotes) get().notify('You have gathered the marginal notes.')
      return
    }

    if (id === 'sigil-ash' || id === 'sigil-moon' || id === 'sigil-key') {
      if (state.collected.includes(id)) return
      const objective = OBJECTIVE_FOR_ITEM[id]
      audio.chime()
      set({
        collected: [...state.collected, id],
        inventory: [...state.inventory, id],
        objectivesDone: objective ? withObjective(state.objectivesDone, objective) : state.objectivesDone,
      })
      const line = PICKUP_LINES[id]
      if (line) get().notify(line)
    }
  },

  advanceDialogue: (choiceIndex) => {
    const nodeId = get().dialogueNodeId
    if (!nodeId) return
    const node = getDialogueNode(nodeId)
    if (!node) {
      set({ dialogueNodeId: null })
      return
    }
    audio.click()
    leaveNode(node, choiceIndex)
  },

  closeExamine: () => set({ examine: null, examineId: null }),

  selectForSlot: (slotIndex, itemId) => {
    const { inventory, placed, gateOpen } = get()
    if (gateOpen || slotIndex < 0 || slotIndex > 2) return
    if (!inventory.includes(itemId) || placed[slotIndex] || placed.some((slot) => slot === itemId)) return
    const next = [...placed] as [ItemId | null, ItemId | null, ItemId | null]
    next[slotIndex] = itemId
    audio.click()
    set({ placed: next, inventory: inventory.filter((id) => id !== itemId) })
  },

  retrieveSigil: (slotIndex) => {
    const { placed, inventory, gateOpen } = get()
    if (gateOpen) return
    const item = placed[slotIndex]
    if (!item) return
    const next = [...placed] as [ItemId | null, ItemId | null, ItemId | null]
    next[slotIndex] = null
    audio.click()
    set({ placed: next, inventory: [...inventory, item] })
  },

  confirmRite: () => {
    const { placed, inventory, gateOpen } = get()
    if (gateOpen) return
    const result = evaluateRite(placed)
    if (result === 'incomplete') {
      get().notify('The altar is still waiting on a stone.')
      return
    }
    if (result === 'wrong') {
      const returned = placed.filter((item): item is ItemId => item != null)
      audio.thud()
      set({ placed: [null, null, null], inventory: [...inventory, ...returned] })
      get().notify('The stone rejects the sequence. The sigils fall cold into your hands.')
      return
    }
    audio.rumble()
    set({
      gateOpen: true,
      placementOpen: false,
      objectivesDone: withObjective(get().objectivesDone, 'open-gate'),
    })
    get().notify('The gate answers. The inner landing is open.')
  },

  closePlacement: () => set({ placementOpen: false }),
  dismissCompletion: () => set({ completionDismissed: true }),

  markThreshold: () => {
    const state = get()
    if (!state.gateOpen || state.crossedThreshold) return
    set({
      crossedThreshold: true,
      completionDismissed: false,
      objectivesDone: withObjective(state.objectivesDone, 'cross'),
    })
  },
}))
