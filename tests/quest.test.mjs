import assert from 'node:assert/strict'
import test from 'node:test'
import { CHAPTER_01 } from '../src/game/config/quests.ts'
import { applyQuestEvent, createQuestProgress } from '../src/game/quest/engine.ts'

function play(events) {
  let progress = createQuestProgress(CHAPTER_01)
  const completed = []
  for (const event of events) {
    const result = applyQuestEvent(CHAPTER_01, progress, event)
    progress = result.progress
    if (result.completedObjective) completed.push(result.completedObjective.id)
  }
  return { progress, completed }
}

test('chapter objectives advance only from matching interaction events', () => {
  const early = play([{ type: 'npc:talk', interactableId: 'academy-caretaker', kind: 'npc' }])
  assert.equal(early.progress.objectiveIndex, 0)

  const started = play([{ type: 'inspect', interactableId: 'courtyard-symbol', kind: 'inspect' }])
  assert.deepEqual(started.completed, ['discover-symbol'])
})

test('the chapter can be completed from the configured event flow', () => {
  const { progress, completed } = play([
    { type: 'inspect', interactableId: 'courtyard-symbol', kind: 'inspect' },
    { type: 'npc:talk', interactableId: 'academy-caretaker', kind: 'npc' },
    { type: 'book:read', interactableId: 'library-record', kind: 'book' },
    { type: 'inspect', interactableId: 'library-inscription', kind: 'inspect' },
    { type: 'clue:collected', interactableId: 'clue-token', kind: 'clue', payload: { clueId: 'clue-token' } },
    { type: 'clue:collected', interactableId: 'clue-slip', kind: 'clue', payload: { clueId: 'clue-slip' } },
    { type: 'clue:collected', interactableId: 'clue-seal', kind: 'clue', payload: { clueId: 'clue-seal' } },
    { type: 'puzzle:solved', interactableId: 'archive-puzzle', kind: 'puzzle', payload: { puzzleId: 'archive-symbols' } },
    { type: 'door:opened', interactableId: 'hidden-archive-door', kind: 'door' },
    { type: 'inspect', interactableId: 'archive-secret', kind: 'inspect' },
  ])

  assert.equal(progress.completed, true)
  assert.equal(completed.at(-1), 'final-secret')
  assert.equal(progress.journal.at(-1)?.id, 'journal-secret')
})

test('clues collected early still finish the clue objective later', () => {
  const { progress } = play([
    { type: 'clue:collected', interactableId: 'clue-token', kind: 'clue', payload: { clueId: 'clue-token' } },
    { type: 'clue:collected', interactableId: 'clue-slip', kind: 'clue', payload: { clueId: 'clue-slip' } },
    { type: 'clue:collected', interactableId: 'clue-seal', kind: 'clue', payload: { clueId: 'clue-seal' } },
    { type: 'inspect', interactableId: 'courtyard-symbol', kind: 'inspect' },
    { type: 'npc:talk', interactableId: 'academy-caretaker', kind: 'npc' },
    { type: 'book:read', interactableId: 'library-record', kind: 'book' },
    { type: 'inspect', interactableId: 'library-inscription', kind: 'inspect' },
  ])
  assert.equal(progress.completedObjectiveIds.includes('collect-clues'), true)
})
