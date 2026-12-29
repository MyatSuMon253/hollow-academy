import { collectInspectionClue } from '../../game/interaction/resolve'
import { useInteractionStore } from '../../game/interaction/store'

export function InspectionPanel() {
  const inspection = useInteractionStore((state) => state.inspection)
  const clues = useInteractionStore((state) => state.clues)
  const setInspectionPage = useInteractionStore((state) => state.setInspectionPage)
  const closeInspection = useInteractionStore((state) => state.closeInspection)

  if (!inspection) return null

  const pages = inspection.pages
  const page = pages?.[inspection.page] ?? inspection.body
  const lastPage = !pages || inspection.page >= pages.length - 1
  const alreadyCollected = Boolean(
    inspection.collectable && clues.some((clue) => clue.id === inspection.collectable?.id),
  )

  return (
    <div className="interaction-overlay">
      <section className="panel interaction-panel inspect-enter" aria-labelledby="inspection-title">
        <p className="eyebrow">Inspection</p>
        <h1 id="inspection-title">{inspection.title}</h1>
        <p className="lede">{page}</p>
        {pages && (
          <p className="interaction-meta">
            Page {inspection.page + 1} of {pages.length}
          </p>
        )}
        <div className="menu-actions">
          {pages && inspection.page > 0 && (
            <button type="button" className="ghost" onClick={() => setInspectionPage(inspection.page - 1)}>
              Previous
            </button>
          )}
          {pages && !lastPage && (
            <button type="button" className="primary" onClick={() => setInspectionPage(inspection.page + 1)}>
              Next page
            </button>
          )}
          {lastPage && inspection.collectable && !alreadyCollected && (
            <button type="button" className="primary" onClick={collectInspectionClue}>
              Collect clue
            </button>
          )}
          <button type="button" className="ghost" onClick={closeInspection}>
            Close
          </button>
        </div>
      </section>
    </div>
  )
}
