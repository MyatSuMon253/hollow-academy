import { useEffect } from 'react'
import { ITEMS } from '../../game/config/items'
import { useGameStore } from '../../game/store'
import { releaseLookLock } from './look'

export function InventoryPanel() {
  const open = useGameStore((state) => state.inventoryOpen)
  const inventory = useGameStore((state) => state.inventory)
  const closePanels = useGameStore((state) => state.closePanels)

  useEffect(() => {
    if (open) releaseLookLock()
  }, [open])

  if (!open) return null

  return (
    <section className="panel inventory" role="dialog" aria-label="Satchel">
      <h2>Satchel</h2>
      {inventory.length === 0 ? <p>Your satchel is empty.</p> : null}
      <ul className="quest-list">
        {inventory.map((id) => (
          <li key={id} className="quest-item">
            <span>
              <small>{ITEMS[id].name}</small>
              <span className="item-desc">{ITEMS[id].description}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="row">
        <button type="button" onClick={closePanels}>
          Close
        </button>
      </div>
    </section>
  )
}
