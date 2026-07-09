export async function requestPermission() {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(console.error)
  }
}

export function checkFollowUps(clients) {
  if (!('serviceWorker' in navigator) || Notification.permission !== 'granted') return

  const today = new Date().toISOString().split('T')[0]
  const due = clients.filter(c => c.followUpDate === today && c.grade !== 'D')

  if (due.length === 0) return

  navigator.serviceWorker.ready.then(sw => {
    sw.active?.postMessage({ type: 'CHECK_FOLLOWUPS', clients: due })
  })
}

export function getPermissionStatus() {
  if (!('Notification' in window)) return 'unsupported'
  return Notification.permission
}
