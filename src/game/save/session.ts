import { CHAPTER_01 } from '../config/quests.ts'
import { checkpointById, sceneFromPosition } from '../config/checkpoints.ts'
import { useInteractionStore } from '../interaction/store.ts'
import { playerPose } from '../player/pose.ts'
import { useQuestStore } from '../quest/store.ts'
import { SAVE_VERSION, type SaveGame, type SceneId } from './schema.ts'
import { loadSave, writeSave } from './storage.ts'

const session = {
  checkpointId: 'courtyard',
  unlocked: new Set<SceneId>(['courtyard']),
}

export function noteCheckpoint(id: string, scene: SceneId) {
  session.checkpointId = id
  session.unlocked.add(scene)
}

export function resetSession() {
  session.checkpointId = 'courtyard'
  session.unlocked = new Set(['courtyard'])
}

export function captureSave(): SaveGame {
  const interaction = useInteractionStore.getState()
  const quest = useQuestStore.getState()
  const checkpoint = checkpointById(session.checkpointId)
  const scene = sceneFromPosition(playerPose.position[0], playerPose.position[2])
  session.unlocked.add(scene)
  return {
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    scene,
    checkpointId: checkpoint.id,
    position: [...checkpoint.position],
    yaw: checkpoint.yaw,
    collectedIds: [...interaction.collectedIds],
    clues: interaction.clues.map((clue) => ({ ...clue })),
    journal: quest.progress.journal.map((entry) => ({ ...entry })),
    completedQuests: quest.progress.completed ? [CHAPTER_01.id] : [],
    quest: {
      ...quest.progress,
      completedObjectiveIds: [...quest.progress.completedObjectiveIds],
      clueIds: [...quest.progress.clueIds],
      flags: [...quest.progress.flags],
      journal: quest.progress.journal.map((entry) => ({ ...entry })),
    },
    unlockedLocations: [...session.unlocked],
    doors: structuredClone(interaction.doors),
  }
}

export function persistProgress() {
  return writeSave(captureSave())
}

export function applySave(save: SaveGame) {
  session.checkpointId = save.checkpointId
  session.unlocked = new Set(save.unlockedLocations)
  useInteractionStore.getState().hydrate({
    clues: save.clues,
    collectedIds: save.collectedIds,
    doors: save.doors,
  })
  useQuestStore.getState().hydrate(save.quest)
  const checkpoint = checkpointById(save.checkpointId)
  return {
    position: save.position ?? checkpoint.position,
    yaw: save.yaw ?? checkpoint.yaw,
    scene: save.scene,
  }
}

export function readContinueSave() {
  return loadSave()
}
