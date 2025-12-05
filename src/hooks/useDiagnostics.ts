import { useState } from 'react'
import { postDiagnose } from '../mocks/api'

export function useDiagnostics(id: string) {
  const [running, setRunning] = useState(false)

  async function startDiagnostics() {
    setRunning(true)
    try {
      await postDiagnose(id)
    } finally {
      setTimeout(() => setRunning(false), 2000)
    }
  }

  return { running, startDiagnostics }
}
