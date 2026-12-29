import { SAVE_KEY, SETTINGS_KEY, type SaveGame, type SavedSettings } from './schema.ts'
import { parseSave, parseSettings } from './validate.ts'

export interface KeyValueStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

function browserStore(): KeyValueStore | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}

export function loadSave(store: KeyValueStore | null = browserStore()): SaveGame | null {
  if (!store) return null
  try {
    return parseSave(store.getItem(SAVE_KEY))
  } catch {
    return null
  }
}

export function writeSave(save: SaveGame, store: KeyValueStore | null = browserStore()) {
  if (!store) return false
  try {
    store.setItem(SAVE_KEY, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}

export function clearSave(store: KeyValueStore | null = browserStore()) {
  try {
    store?.removeItem(SAVE_KEY)
  } catch {
    // Ignore storage failures and keep the in-memory session playable.
  }
}

export function loadSettings(store: KeyValueStore | null = browserStore()): SavedSettings | null {
  if (!store) return null
  try {
    return parseSettings(store.getItem(SETTINGS_KEY))
  } catch {
    return null
  }
}

export function writeSettings(settings: SavedSettings, store: KeyValueStore | null = browserStore()) {
  if (!store) return false
  try {
    store.setItem(SETTINGS_KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}
