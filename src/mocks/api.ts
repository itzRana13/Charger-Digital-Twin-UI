export async function fetchChargerStatus(id: string) {
  await new Promise((r) => setTimeout(r, 300))
  return {
    status: 'offline',
    temperature: 36,
    weather: 'Cloudy',
    location: 'Dubai',
    health: 'Good',
    power: { l1: 12.3, l2: 11.7, l3: 13.0 },
    connectivity: { wifi: true, lan: false, sim: true },
  }
}

export async function postDiagnose(id: string) {
  await new Promise((r) => setTimeout(r, 500))
  return { diagnosticsStarted: true, timestamp: new Date().toISOString() }
}

export async function fetchNotifications(id: string) {
  await new Promise((r) => setTimeout(r, 200))
  return [
    { type: 'warning', message: 'OverCurrentFailure', time: '13/06/2025 | 09:04:34' },
    { type: 'error', message: 'The EVSE has no internet connectivity', time: '13/06/2025 | 08:09:13' },
    { type: 'warning', message: 'PowerLoss', time: '13/06/2025 | 08:04:11' },
    { type: 'warning', message: 'REMOTE_STOP', time: '13/06/2025 | 07:32:46' },
  ]
}
