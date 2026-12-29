import { create } from 'zustand'
import { useInteractionStore } from './interaction/store'
import type { GamePhase, RenderQuality, Settings } from './types'

interface GameState {
  phase: GamePhase
  settingsOpen: boolean
  worldReady: boolean
  settings: Settings
  setWorldReady: (ready: boolean) => void
  finishLoading: () => void
  startGame: () => void
  returnToMenu: () => void
  openSettings: () => void
  closeSettings: () => void
  setQuality: (quality: RenderQuality) => void
  setLamps: (lamps: boolean) => void
}

export const useGameStore = create<GameState>((set) => ({
  phase: 'loading',
  settingsOpen: false,
  worldReady: false,
  settings: { quality: 'high', lamps: true },
  setWorldReady: (worldReady) => set({ worldReady }),
  finishLoading: () =>
    set((state) => (state.phase === 'loading' ? { phase: 'menu' } : state)),
  startGame: () => {
    useInteractionStore.getState().reset()
    set({ phase: 'playing', settingsOpen: false })
  },
  returnToMenu: () => {
    useInteractionStore.getState().reset()
    set({ phase: 'menu', settingsOpen: false })
  },
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  setQuality: (quality) =>
    set((state) => ({ settings: { ...state.settings, quality } })),
  setLamps: (lamps) => set((state) => ({ settings: { ...state.settings, lamps } })),
}))
