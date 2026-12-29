import { useAssetStatus } from '../../game/assets/status'
import { useGameStore } from '../../game/store'

export function AssetNotice() {
  const phase = useGameStore((state) => state.phase)
  const loading = useAssetStatus((state) => state.loading)
  const missing = useAssetStatus((state) => state.missing)

  if (phase === 'loading' || phase === 'menu') return null
  if (loading.length === 0 && missing.length === 0) return null

  return (
    <div className="asset-notice" role="status">
      {loading.length > 0 && <p>Loading environment models…</p>}
      {missing.length > 0 && (
        <p>Some models are missing. Placeholder stone is shown instead.</p>
      )}
    </div>
  )
}
