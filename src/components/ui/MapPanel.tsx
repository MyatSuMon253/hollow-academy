import { sceneFromPosition } from '../../game/config/checkpoints'
import { playerPose } from '../../game/player/pose'
import { useGameStore } from '../../game/store'
import { readContinueSave } from '../../game/save/session'

const ROOMS = [
  { id: 'courtyard', label: 'Courtyard', x: 118, y: 78 },
  { id: 'library', label: 'Library', x: 48, y: 78 },
  { id: 'archive', label: 'Archive', x: 48, y: 128 },
] as const

export function MapPanel() {
  const phase = useGameStore((state) => state.phase)
  const pausePanel = useGameStore((state) => state.pausePanel)
  const setPausePanel = useGameStore((state) => state.setPausePanel)
  const unlocked = readContinueSave()?.unlockedLocations ?? ['courtyard']
  const here = sceneFromPosition(playerPose.position[0], playerPose.position[2])

  if (phase !== 'paused' || pausePanel !== 'map') return null

  return (
    <div className="menu-screen">
      <section className="panel" aria-labelledby="map-title">
        <p className="eyebrow">Grounds</p>
        <h1 id="map-title">Map</h1>
        <svg className="academy-map" viewBox="0 0 180 170" role="img" aria-label="Academy map">
          <rect x="16" y="24" width="148" height="128" fill="#1a1612" stroke="#c4a574" />
          {ROOMS.map((room) => {
            const open = unlocked.includes(room.id)
            return (
              <g key={room.id}>
                <circle cx={room.x} cy={room.y} r="10" fill={here === room.id ? '#c4a574' : open ? '#6d6254' : '#2a2520'} />
                <text x={room.x} y={room.y + 24} textAnchor="middle" fill="#efe6d6" fontSize="10">
                  {open ? room.label : 'Unknown'}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="menu-actions">
          <button type="button" className="primary" onClick={() => setPausePanel('root')}>
            Back
          </button>
        </div>
      </section>
    </div>
  )
}
