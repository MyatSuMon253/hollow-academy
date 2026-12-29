import { useEffect } from 'react'
import { onInteraction } from '../../game/interaction/events'
import { playDoor } from '../../game/audio/engine'
import { persistProgress } from '../../game/save/session'
import { useGameStore } from '../../game/store'

export function SaveBridge() {
  useEffect(() => {
    const stop = onInteraction((event) => {
      if (event.type === 'door:opened') playDoor('open')
      if (event.type === 'door:closed') playDoor('close')
      if (event.type === 'door:locked') playDoor('locked')
      if (useGameStore.getState().phase === 'playing' || useGameStore.getState().phase === 'paused') {
        persistProgress()
      }
    })
    const onHide = () => {
      const phase = useGameStore.getState().phase
      if (phase === 'playing' || phase === 'paused') persistProgress()
    }
    window.addEventListener('beforeunload', onHide)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      stop()
      window.removeEventListener('beforeunload', onHide)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  return null
}
