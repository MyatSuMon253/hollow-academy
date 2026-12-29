import { useInteractionStore } from '../../game/interaction/store'

export function DialoguePanel() {
  const dialogue = useInteractionStore((state) => state.dialogue)
  const advanceDialogue = useInteractionStore((state) => state.advanceDialogue)
  const closeDialogue = useInteractionStore((state) => state.closeDialogue)

  if (!dialogue) return null

  const line = dialogue.lines[dialogue.index]
  const last = dialogue.index >= dialogue.lines.length - 1

  return (
    <div className="interaction-overlay">
      <section className="panel interaction-panel" aria-labelledby="dialogue-title">
        <p className="eyebrow">Conversation</p>
        <h1 id="dialogue-title">{line.speaker}</h1>
        <p className="lede">{line.text}</p>
        <div className="menu-actions">
          <button type="button" className="primary" onClick={advanceDialogue}>
            {last ? 'End conversation' : 'Continue'}
          </button>
          <button type="button" className="ghost" onClick={closeDialogue}>
            Leave
          </button>
        </div>
      </section>
    </div>
  )
}
