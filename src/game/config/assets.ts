export interface EnvironmentAsset {
  id: string
  url: string
  fallback: 'shelf' | 'urn'
}

export const ENVIRONMENT_ASSETS: readonly EnvironmentAsset[] = [
  { id: 'library-shelf', url: '/models/library-shelf.glb', fallback: 'shelf' },
  { id: 'courtyard-urn', url: '/models/courtyard-urn.glb', fallback: 'urn' },
]

export function getEnvironmentAsset(id: string) {
  const asset = ENVIRONMENT_ASSETS.find((entry) => entry.id === id)
  if (!asset) throw new Error(`Unknown environment asset: ${id}`)
  return asset
}
