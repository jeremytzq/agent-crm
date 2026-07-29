import { config } from '../config.js'

function url(params) {
  const base = config.APPS_SCRIPT_URL
  if (!base) throw new Error('APPS_SCRIPT_URL not set in config.js')
  const q = new URLSearchParams(params).toString()
  return `${base}?${q}`
}

export async function fetchClients() {
  const res = await fetch(url({ action: 'getAll' }))
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data.clients || []
}

export async function createClient(client) {
  const res = await fetch(url({ action: 'create', data: JSON.stringify(client) }))
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data.client
}

export async function updateClient(id, updates) {
  const res = await fetch(url({ action: 'update', id, data: JSON.stringify(updates) }))
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data.client
}

export async function deleteClient(id) {
  const res = await fetch(url({ action: 'delete', id }))
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return true
}

// Offline-first: cache clients in localStorage as fallback
export function cacheClients(clients) {
  localStorage.setItem('crm_clients_cache', JSON.stringify(clients))
  localStorage.setItem('crm_clients_cached_at', Date.now())
}

export function getCachedClients() {
  try {
    const clients = JSON.parse(localStorage.getItem('crm_clients_cache') || '[]')
    // Normalize IDs to strings — Google Sheets stores numeric timestamps as numbers
    return clients.map(c => ({ ...c, id: String(c.id) }))
  } catch {
    return []
  }
}
