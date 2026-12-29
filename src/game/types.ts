export type GamePhase = 'loading' | 'menu' | 'playing' | 'paused'

export type RenderQuality = 'performance' | 'high'

export type PausePanel = 'root' | 'settings' | 'journal' | 'inventory' | 'map'

export interface Settings {
  quality: RenderQuality
  lamps: boolean
  volume: number
}
