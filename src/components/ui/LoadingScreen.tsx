import { useEffect, useState } from 'react'
import { DefaultLoadingManager } from 'three'
import { useGameStore } from '../../game/store'

const MIN_LOAD_MS = 900

export function LoadingScreen() {
  const phase = useGameStore((state) => state.phase)
  const worldReady = useGameStore((state) => state.worldReady)
  const finishLoading = useGameStore((state) => state.finishLoading)
  const [minElapsed, setMinElapsed] = useState(false)
  const [slow, setSlow] = useState(false)
  const [assetProgress, setAssetProgress] = useState(0)
  const shown = worldReady ? 100 : Math.max(8, Math.round(assetProgress))

  useEffect(() => {
    DefaultLoadingManager.onProgress = (_url, loaded, total) => {
      setAssetProgress(total ? (loaded / total) * 100 : 0)
    }
    const minTimer = window.setTimeout(() => setMinElapsed(true), MIN_LOAD_MS)
    const slowTimer = window.setTimeout(() => setSlow(true), 8000)
    return () => {
      window.clearTimeout(minTimer)
      window.clearTimeout(slowTimer)
    }
  }, [])

  useEffect(() => {
    if (phase === 'loading' && worldReady && minElapsed) finishLoading()
  }, [phase, worldReady, minElapsed, finishLoading])

  if (phase !== 'loading') return null

  return (
    <div className="loading-screen" role="status" aria-live="polite" aria-busy="true">
      <div className="panel loading-panel">
        <p className="eyebrow">Vestibule of Echoes</p>
        <h1>The Hollow Academy</h1>
        <p className="lede">
          {slow && !worldReady
            ? 'The hall is taking longer than it should. WebGL may be unavailable.'
            : 'The lamps are being lit. The stone is settling.'}
        </p>
        <p className="interaction-meta">{shown}%</p>
        <div className="loading-bar" aria-hidden="true">
          <span className={worldReady ? 'ready' : undefined} style={{ width: `${shown}%` }} />
        </div>
      </div>
    </div>
  )
}
