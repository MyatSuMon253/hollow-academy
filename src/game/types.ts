export type GamePhase = 'loading' | 'menu' | 'playing'

export type RenderQuality = 'performance' | 'high'

export interface Settings {
  quality: RenderQuality
  lamps: boolean
}
