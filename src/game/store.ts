import { create } from 'zustand'
import { setAudioVolume, startAudio, stopAudio } from './audio/engine'
import { PLAYER } from './config/player'
import { useInteractionStore } from './interaction/store'
import { applySave, persistProgress, readContinueSave, resetSession } from './save/session'
import { clearSave, loadSettings, writeSettings } from './save/storage'
import { useQuestStore } from './quest/store'
import type { GamePhase, PausePanel, RenderQuality, Settings } from './types'

interface GameState {
  phase: GamePhase
  settingsOpen: boolean
  pausePanel: PausePanel
  worldReady: boolean
  hasSave: boolean
  spawn: { position: [number, number, number]; yaw: number }
  settings: Settings
  setWorldReady: (ready: boolean) => void
  finishLoading: () => void
  startGame: () => void
  continueGame: () => boolean
  pauseGame: () => void
  resumeGame: () => void
  returnToMenu: () => void
  openSettings: () => void
  closeSettings: () => void
  setPausePanel: (panel: PausePanel) => void
  setQuality: (quality: RenderQuality) => void
  setLamps: (lamps: boolean) => void
  setVolume: (volume: number) => void
  refreshSaveFlag: () => void
}

const storedSettings = loadSettings()

function persistSettings(settings: Settings) {
  writeSettings(settings)
  setAudioVolume(settings.volume)
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'loading',
  settingsOpen: false,
  pausePanel: 'root',
  worldReady: false,
  hasSave: Boolean(readContinueSave()),
  spawn: { position: [...PLAYER.spawn.position], yaw: PLAYER.spawn.yaw },
  settings: storedSettings ?? { quality: 'high', lamps: true, volume: 0.7 },
  setWorldReady: (worldReady) => set({ worldReady }),
  finishLoading: () =>
    set((state) => (state.phase === 'loading' ? { phase: 'menu' } : state)),
  startGame: () => {
    clearSave()
    resetSession()
    useInteractionStore.getState().reset()
    useQuestStore.getState().start()
    void startAudio()
    set({
      phase: 'playing',
      settingsOpen: false,
      pausePanel: 'root',
      hasSave: false,
      spawn: { position: [...PLAYER.spawn.position], yaw: PLAYER.spawn.yaw },
    })
  },
  continueGame: () => {
    const save = readContinueSave()
    if (!save) {
      set({ hasSave: false })
      return false
    }
    const spawn = applySave(save)
    void startAudio()
    set({
      phase: 'playing',
      settingsOpen: false,
      pausePanel: 'root',
      spawn: { position: [...spawn.position], yaw: spawn.yaw },
    })
    return true
  },
  pauseGame: () => {
    if (get().phase !== 'playing') return
    persistProgress()
    set({ phase: 'paused', pausePanel: 'root', hasSave: true })
  },
  resumeGame: () => {
    if (get().phase !== 'paused') return
    set({ phase: 'playing', pausePanel: 'root' })
  },
  returnToMenu: () => {
    if (get().phase === 'playing' || get().phase === 'paused') persistProgress()
    stopAudio()
    useInteractionStore.getState().reset()
    useQuestStore.getState().reset()
    set({
      phase: 'menu',
      settingsOpen: false,
      pausePanel: 'root',
      hasSave: Boolean(readContinueSave()),
    })
  },
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  setPausePanel: (pausePanel) => set({ pausePanel }),
  setQuality: (quality) =>
    set((state) => {
      const settings = { ...state.settings, quality }
      persistSettings(settings)
      return { settings }
    }),
  setLamps: (lamps) =>
    set((state) => {
      const settings = { ...state.settings, lamps }
      persistSettings(settings)
      return { settings }
    }),
  setVolume: (volume) =>
    set((state) => {
      const settings = { ...state.settings, volume }
      persistSettings(settings)
      return { settings }
    }),
  refreshSaveFlag: () => set({ hasSave: Boolean(readContinueSave()) }),
}))

setAudioVolume((storedSettings ?? { volume: 0.7 }).volume)
