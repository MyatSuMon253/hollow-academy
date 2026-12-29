import type { RenderQuality } from '../types'

export interface QualityPreset {
  dpr: number | [number, number]
  shadows: boolean
  shadowMapSize: number
  antialias: boolean
  pointLightShadows: boolean
}

export const QUALITY_PRESETS: Record<RenderQuality, QualityPreset> = {
  performance: {
    dpr: 1,
    shadows: false,
    shadowMapSize: 512,
    antialias: false,
    pointLightShadows: false,
  },
  high: {
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    antialias: true,
    pointLightShadows: false,
  },
}
