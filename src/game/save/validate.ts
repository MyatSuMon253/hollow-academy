import { SAVE_VERSION, type SaveGame, type SavedSettings, type SceneId } from './schema.ts'
import type { RenderQuality } from '../types.ts'

const SCENES: SceneId[] = ['courtyard', 'library', 'archive']

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((entry) => typeof entry === 'string')
}

function isVec3(value: unknown): value is [number, number, number] {
  return Array.isArray(value) && value.length === 3 && value.every((entry) => Number.isFinite(entry))
}

function isScene(value: unknown): value is SceneId {
  return typeof value === 'string' && SCENES.includes(value as SceneId)
}

export function parseSave(raw: string | null): SaveGame | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!isRecord(data) || data.version !== SAVE_VERSION) return null
    if (typeof data.savedAt !== 'string' || !isScene(data.scene)) return null
    if (typeof data.checkpointId !== 'string' || !isVec3(data.position)) return null
    if (typeof data.yaw !== 'number' || !Number.isFinite(data.yaw)) return null
    if (!isStringArray(data.collectedIds) || !Array.isArray(data.clues)) return null
    if (!Array.isArray(data.journal) || !isStringArray(data.completedQuests)) return null
    if (!isRecord(data.quest) || !isRecord(data.doors)) return null
    if (!Array.isArray(data.unlockedLocations) || !data.unlockedLocations.every(isScene)) return null
    if (typeof data.quest.questId !== 'string' || typeof data.quest.objectiveIndex !== 'number') return null
    if (!isStringArray(data.quest.completedObjectiveIds) || !isStringArray(data.quest.clueIds)) return null
    if (!isStringArray(data.quest.flags) || !Array.isArray(data.quest.journal)) return null
    if (typeof data.quest.completed !== 'boolean') return null
    return data as unknown as SaveGame
  } catch {
    return null
  }
}

export function parseSettings(raw: string | null): SavedSettings | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as unknown
    if (!isRecord(data)) return null
    const quality = data.quality
    if (quality !== 'performance' && quality !== 'high') return null
    if (typeof data.lamps !== 'boolean') return null
    const volume = typeof data.volume === 'number' && Number.isFinite(data.volume)
      ? Math.min(1, Math.max(0, data.volume))
      : 0.7
    return { quality: quality as RenderQuality, lamps: data.lamps, volume }
  } catch {
    return null
  }
}
