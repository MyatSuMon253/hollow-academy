import { useEffect } from 'react'
import { useQuestStore } from '../../game/quest/store'
import { useGameStore } from '../../game/store'

export function QuestNotice() {
  const playing = useGameStore((state) => state.phase === 'playing')
  const notice = useQuestStore((state) => state.notice)
  const clearNotice = useQuestStore((state) => state.clearNotice)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(clearNotice, 3200)
    return () => window.clearTimeout(timer)
  }, [notice, clearNotice])

  if (!playing || !notice) return null

  return (
    <div className="quest-notice" role="status">
      <p className="eyebrow">{notice.title}</p>
      <p>{notice.text}</p>
    </div>
  )
}
