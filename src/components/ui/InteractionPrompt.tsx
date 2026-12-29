import { useInteractionStore } from '../../game/interaction/store'
import { useGameStore } from '../../game/store'

export function InteractionPrompt() {
  const playing = useGameStore((state) => state.phase === 'playing')
  const promptText = useInteractionStore((state) => state.promptText)
  const busy = useInteractionStore((state) => Boolean(state.inspection || state.dialogue))

  if (!playing || !promptText || busy) return null

  return (
    <div className="interaction-prompt" role="status">
      <kbd>E</kbd>
      <span>{promptText}</span>
    </div>
  )
}
