import { useEffect } from 'react'
import { useGameStore } from '../../game/store'
import type { RenderQuality } from '../../game/types'

const QUALITIES: { value: RenderQuality; label: string }[] = [
  { value: 'performance', label: 'Performance' },
  { value: 'high', label: 'High' },
]

export function SettingsPanel() {
  const quality = useGameStore((state) => state.settings.quality)
  const lamps = useGameStore((state) => state.settings.lamps)
  const setQuality = useGameStore((state) => state.setQuality)
  const setLamps = useGameStore((state) => state.setLamps)
  const closeSettings = useGameStore((state) => state.closeSettings)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Escape') closeSettings()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeSettings])

  return (
    <section className="panel" aria-labelledby="settings-title">
      <p className="eyebrow">Preferences</p>
      <h1 id="settings-title">Settings</h1>
      <p className="lede">Kept for this visit only. Nothing is written to disk.</p>

      <fieldset className="setting">
        <legend>Render quality</legend>
        <div className="choice-row">
          {QUALITIES.map((option) => (
            <label key={option.value} className={quality === option.value ? 'selected' : undefined}>
              <input
                type="radio"
                name="quality"
                value={option.value}
                checked={quality === option.value}
                onChange={() => setQuality(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="toggle">
        <input
          type="checkbox"
          checked={lamps}
          onChange={(event) => setLamps(event.target.checked)}
        />
        <span>Entrance lamps</span>
      </label>

      <div className="menu-actions">
        <button type="button" className="primary" onClick={closeSettings}>
          Back
        </button>
      </div>
    </section>
  )
}
