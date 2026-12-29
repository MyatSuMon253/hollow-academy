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
  const volume = useGameStore((state) => state.settings.volume)
  const phase = useGameStore((state) => state.phase)
  const setQuality = useGameStore((state) => state.setQuality)
  const setLamps = useGameStore((state) => state.setLamps)
  const setVolume = useGameStore((state) => state.setVolume)
  const closeSettings = useGameStore((state) => state.closeSettings)
  const setPausePanel = useGameStore((state) => state.setPausePanel)

  const close = () => {
    if (phase === 'paused') setPausePanel('root')
    else closeSettings()
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Escape' && phase !== 'paused') closeSettings()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeSettings, phase])

  return (
    <section className="panel" aria-labelledby="settings-title">
      <p className="eyebrow">Preferences</p>
      <h1 id="settings-title">Settings</h1>
      <p className="lede">
        Performance turns off shadows and lowers pixel density. High keeps sharper lighting.
        These choices stay on this device.
      </p>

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

      <label className="setting">
        <span>Volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
        />
      </label>

      <div className="menu-actions">
        <button type="button" className="primary" onClick={close}>
          Back
        </button>
      </div>
    </section>
  )
}
