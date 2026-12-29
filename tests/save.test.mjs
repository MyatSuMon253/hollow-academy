import assert from 'node:assert/strict'
import test from 'node:test'
import { parseSave, parseSettings } from '../src/game/save/validate.ts'
import { loadSave, writeSave } from '../src/game/save/storage.ts'
import { SAVE_KEY, SAVE_VERSION } from '../src/game/save/schema.ts'

function memoryStore(initial = {}) {
  const data = { ...initial }
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value)
    },
    removeItem: (key) => {
      delete data[key]
    },
  }
}

function validSave() {
  return {
    version: SAVE_VERSION,
    savedAt: '2026-12-29T00:00:00.000Z',
    scene: 'library',
    checkpointId: 'library',
    position: [-12.2, 0.82, 12],
    yaw: 1.57,
    collectedIds: ['clue-token'],
    clues: [{ id: 'clue-token', title: 'Brass token', text: 'A moon.' }],
    journal: [{ id: 'journal-symbol', title: 'Mark', text: 'A bell.' }],
    completedQuests: [],
    quest: {
      questId: 'chapter-01',
      objectiveIndex: 2,
      completedObjectiveIds: ['discover-symbol', 'talk-caretaker'],
      clueIds: ['clue-token'],
      flags: ['inspect:courtyard-symbol'],
      journal: [{ id: 'journal-symbol', title: 'Mark', text: 'A bell.' }],
      completed: false,
    },
    unlockedLocations: ['courtyard', 'library'],
    doors: { 'hidden-archive-door': { locked: true, open: false } },
  }
}

test('saving and loading restores a valid chapter save', () => {
  const store = memoryStore()
  assert.equal(writeSave(validSave(), store), true)
  const loaded = loadSave(store)
  assert.equal(loaded?.scene, 'library')
  assert.deepEqual(loaded?.collectedIds, ['clue-token'])
  assert.equal(loaded?.quest.objectiveIndex, 2)
})

test('missing or invalid save data falls back safely', () => {
  assert.equal(parseSave(null), null)
  assert.equal(parseSave('{'), null)
  assert.equal(parseSave(JSON.stringify({ version: 99 })), null)
  assert.equal(parseSave(JSON.stringify({ ...validSave(), position: [1, 2] })), null)
  assert.equal(loadSave(memoryStore({ [SAVE_KEY]: 'nope' })), null)
})

test('settings validation keeps a usable fallback', () => {
  assert.equal(parseSettings(null), null)
  assert.deepEqual(parseSettings(JSON.stringify({ quality: 'high', lamps: true, volume: 0.4 })), {
    quality: 'high',
    lamps: true,
    volume: 0.4,
  })
  assert.equal(parseSettings(JSON.stringify({ quality: 'ultra', lamps: true })), null)
})
