import { useEffect, useState } from 'react'
import { ITEMS } from '../../game/config/items'
import { useGameStore } from '../../game/store'
import type { ItemId } from '../../game/types'
import { releaseLookLock } from './look'

const SLOT_LABELS = ['What is spent', 'What regards', 'What unlatches'] as const

export function PlacementPanel() {
  const open = useGameStore((state) => state.placementOpen)
  const inventory = useGameStore((state) => state.inventory)
  const placed = useGameStore((state) => state.placed)
  const selectForSlot = useGameStore((state) => state.selectForSlot)
  const retrieveSigil = useGameStore((state) => state.retrieveSigil)
  const confirmRite = useGameStore((state) => state.confirmRite)
  const closePlacement = useGameStore((state) => state.closePlacement)
  const [selected, setSelected] = useState<ItemId | null>(null)

  useEffect(() => {
    if (open) releaseLookLock()
    if (!open) setSelected(null)
  }, [open])

  if (!open) return null

  const ready = placed.every((slot) => slot != null)

  return (
    <section className="panel placement" role="dialog" aria-label="Altar">
      <h2>Altar of the vow</h2>
      <p>Choose a sigil, then a place. The floor inscription is still there if you need it.</p>
      <div className="slots">
        {SLOT_LABELS.map((label, index) => {
          const item = placed[index]
          return (
            <div className="slot" key={label}>
              <span>
                {index + 1}. {label}
              </span>
              {item ? (
                <button type="button" onClick={() => retrieveSigil(index)}>
                  {ITEMS[item].name}
                  <small>Take back</small>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!selected}
                  onClick={() => {
                    if (!selected) return
                    selectForSlot(index, selected)
                    setSelected(null)
                  }}
                >
                  {selected ? `Lay ${ITEMS[selected].name}` : 'Empty'}
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="choices">
        {inventory.map((id) => (
          <button
            key={id}
            type="button"
            className="item-pick"
            onClick={() => setSelected(id)}
            aria-pressed={selected === id}
          >
            <small>{selected === id ? 'Selected' : 'Carried'}</small>
            {ITEMS[id].name}
          </button>
        ))}
        {inventory.length === 0 ? <p>No sigils left in your satchel.</p> : null}
      </div>
      <div className="row">
        <button className="primary" type="button" disabled={!ready} onClick={confirmRite}>
          Speak the rite
        </button>
        <button className="ghost" type="button" onClick={closePlacement}>
          Step back
        </button>
      </div>
    </section>
  )
}
