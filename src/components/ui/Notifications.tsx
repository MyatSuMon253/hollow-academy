import { useEffect } from 'react'
import { useGameStore } from '../../game/store'

export function Notifications() {
  const notification = useGameStore((state) => state.notification)
  const notificationId = useGameStore((state) => state.notificationId)
  const clearNotification = useGameStore((state) => state.clearNotification)
  const phase = useGameStore((state) => state.phase)

  useEffect(() => {
    if (!notification) return
    const timeout = window.setTimeout(() => clearNotification(), 4200)
    return () => window.clearTimeout(timeout)
  }, [notification, notificationId, clearNotification])

  if (phase === 'menu' || !notification) return null
  return <div className="toast">{notification}</div>
}
