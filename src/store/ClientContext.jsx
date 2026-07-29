import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { fetchClients, createClient, updateClient, deleteClient, cacheClients, getCachedClients } from '../services/api.js'
import { checkFollowUps } from '../services/notifications.js'
import { config } from '../config.js'

const ClientContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'SET_CLIENTS':
      return { ...state, clients: action.payload, loading: false, error: null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'ADD_CLIENT':
      return { ...state, clients: [action.payload, ...state.clients] }
    case 'UPDATE_CLIENT':
      return {
        ...state,
        clients: state.clients.map(c =>
          String(c.id) === String(action.payload.id) ? action.payload : c
        ),
      }
    case 'DELETE_CLIENT':
      return { ...state, clients: state.clients.filter(c => String(c.id) !== String(action.payload)) }
    default:
      return state
  }
}

export function ClientProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    clients: getCachedClients(),
    loading: false,
    error: null,
  })

  const loadClients = useCallback(async () => {
    if (!config.APPS_SCRIPT_URL) return
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const clients = await fetchClients()
      dispatch({ type: 'SET_CLIENTS', payload: clients })
      cacheClients(clients)
      checkFollowUps(clients)
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message })
    }
  }, [])

  useEffect(() => { loadClients() }, [loadClients])

  async function addClient(data) {
    const client = await createClient(data)
    dispatch({ type: 'ADD_CLIENT', payload: client })
    return client
  }

  async function editClient(id, updates) {
    const client = await updateClient(id, updates)
    dispatch({ type: 'UPDATE_CLIENT', payload: client })
    return client
  }

  async function removeClient(id) {
    await deleteClient(id)
    dispatch({ type: 'DELETE_CLIENT', payload: id })
  }

  return (
    <ClientContext.Provider value={{ ...state, loadClients, addClient, editClient, removeClient }}>
      {children}
    </ClientContext.Provider>
  )
}

export function useClients() {
  return useContext(ClientContext)
}
