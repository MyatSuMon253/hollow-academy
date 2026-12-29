import { getDialogueNode } from '../../game/config/dialogue'
import { useGameStore } from '../../game/store'
import { useEffect } from 'react'
import { releaseLookLock } from './look'

export function DialogueBox() {
  const nodeId = useGameStore((state) => state.dialogueNodeId)
  const advance = useGameStore((state) => state.advanceDialogue)
  const node = nodeId ? getDialogueNode(nodeId) : null

  useEffect(() => {
    if (node) releaseLookLock()
  }, [node])

  if (!node) return null

  return (
    <section className="panel dialogue" role="dialog" aria-label="Conversation">
      <p className="speaker">{node.speaker}</p>
      <p>{node.text}</p>
      {node.choices ? (
        <div className="choices">
          {node.choices.map((choice, index) => (
            <button key={choice.text} type="button" onClick={() => advance(index)}>
              {index + 1}. {choice.text}
            </button>
          ))}
        </div>
      ) : (
        <div className="row">
          <button type="button" onClick={() => advance()}>
            Continue
          </button>
        </div>
      )}
    </section>
  )
}
