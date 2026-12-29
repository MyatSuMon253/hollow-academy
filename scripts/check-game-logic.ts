import { resolveElowenNode } from '../src/game/config/dialogue.ts'
import { evaluateRite } from '../src/game/logic/rite.ts'
import { nearestPrompt } from '../src/game/logic/interactions.ts'
import { useGameStore } from '../src/game/store.ts'
import type { GameSnapshot, ItemId } from '../src/game/types.ts'

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message)
}

const empty = (): GameSnapshot => ({
  flags: { met_elowen: false, heard_hint: false, read_inscription: false },
  inventory: [],
  placed: [null, null, null],
  objectivesDone: [],
  gateOpen: false,
  collected: [],
})

const riteCases: [readonly (ItemId | null)[], string][] = [
  [['sigil-ash', 'sigil-moon', 'sigil-key'], 'correct'],
  [['sigil-moon', 'sigil-ash', 'sigil-key'], 'wrong'],
  [['sigil-ash', null, 'sigil-key'], 'incomplete'],
]
for (const [slots, expected] of riteCases) {
  assert(evaluateRite(slots) === expected, `rite ${expected}`)
}

const base = empty()
assert(resolveElowenNode(base) === 'elowen_intro', 'intro node')
assert(resolveElowenNode({ ...base, flags: { ...base.flags, met_elowen: true } }) === 'elowen_return', 'return node')
assert(
  resolveElowenNode({
    ...base,
    collected: ['sigil-ash', 'sigil-moon', 'sigil-key'],
  }) === 'elowen_has_sigils',
  'sigil node',
)
assert(resolveElowenNode({ ...base, gateOpen: true }) === 'elowen_open', 'open node')

const moonFloor = nearestPrompt([7.42, 0.08, -0.4], base)
assert(moonFloor?.id !== 'sigil-moon', 'moon sigil is not reachable from the floor')
const moonGallery = nearestPrompt([7.42, 1.44, -0.4], base)
assert(moonGallery?.id === 'sigil-moon', 'moon sigil is reachable on the gallery')
const taken = nearestPrompt([-7.2, 0.1, -4.15], { ...base, collected: ['sigil-ash'] })
assert(taken?.id !== 'sigil-ash', 'collected sigil hides its prompt')

const store = useGameStore.getState()
store.returnToTitle()
useGameStore.setState({ phase: 'playing' })
useGameStore.getState().interact('elowen')
assert(useGameStore.getState().dialogueNodeId === 'elowen_intro', 'speaking opens the intro')
assert(useGameStore.getState().objectivesDone.includes('speak-elowen'), 'speaking completes the objective')
useGameStore.getState().advanceDialogue(2)
assert(useGameStore.getState().dialogueNodeId === null, 'a closing choice ends dialogue')

useGameStore.getState().interact('sigil-ash')
useGameStore.getState().interact('sigil-key')
useGameStore.getState().interact('sigil-moon')
assert(useGameStore.getState().inventory.length === 3, 'three sigils enter the satchel')
useGameStore.getState().selectForSlot(0, 'sigil-moon')
useGameStore.getState().selectForSlot(1, 'sigil-ash')
useGameStore.getState().selectForSlot(2, 'sigil-key')
useGameStore.getState().confirmRite()
assert(useGameStore.getState().gateOpen === false, 'wrong order keeps the gate shut')
assert(useGameStore.getState().inventory.length === 3, 'wrong order returns the sigils')

useGameStore.getState().selectForSlot(0, 'sigil-ash')
useGameStore.getState().selectForSlot(1, 'sigil-moon')
useGameStore.getState().selectForSlot(2, 'sigil-key')
useGameStore.getState().confirmRite()
assert(useGameStore.getState().gateOpen === true, 'correct order opens the gate')
assert(useGameStore.getState().objectivesDone.includes('open-gate'), 'opening completes the objective')
useGameStore.getState().markThreshold()
assert(useGameStore.getState().crossedThreshold === true, 'crossing the threshold completes the slice')
useGameStore.getState().returnToTitle()
assert(useGameStore.getState().gateOpen === false, 'title reset closes the gate')
assert(useGameStore.getState().inventory.length === 0, 'title reset clears the satchel')

console.log('game logic checks passed')
