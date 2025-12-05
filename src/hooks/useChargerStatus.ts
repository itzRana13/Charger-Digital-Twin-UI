import { useEffect, useState } from 'react'
import { fetchChargerStatus } from '../mocks/api'

export type ChargerStatus = {
  status: string
  temperature: number
  weather: string
  location: string
  health: string
  power: { l1: number; l2: number; l3: number }
  connectivity: { wifi: boolean; lan: boolean; sim: boolean }
}

export function useChargerStatus(id: string) {
  const [status, setStatus] = useState<ChargerStatus | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      const res = await fetchChargerStatus(id)
      if (mounted) setStatus(res)
    }

    load()
    const iv = setInterval(load, 5000)
    return () => {
      mounted = false
      clearInterval(iv)
    }
  }, [id])

  return { status }
}
