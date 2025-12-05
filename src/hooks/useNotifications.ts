import { useEffect, useState } from 'react'
import { fetchNotifications } from '../mocks/api'

export type Notification = {
  type: 'warning' | 'info' | 'error'
  message: string
  time: string
}

export function useNotifications(id: string) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    let mounted = true

    async function load() {
      const res = await fetchNotifications(id)
      if (mounted) setNotifications(res)
    }

    load()
    const iv = setInterval(async () => {
      const res = await fetchNotifications(id)
      if (mounted) setNotifications(res)
    }, 7000)

    return () => {
      mounted = false
      clearInterval(iv)
    }
  }, [id])

  return { notifications }
}
