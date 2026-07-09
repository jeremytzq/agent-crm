import { useState } from 'react'
import { config } from '../config.js'
import { requestPermission, getPermissionStatus, registerServiceWorker } from '../services/notifications.js'
import { useClients } from '../store/ClientContext.jsx'

export function Settings() {
  const { clients, loadClients, loading } = useClients()
  const [permStatus, setPermStatus] = useState(getPermissionStatus())
  const [syncing, setSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState(null)

  async function handleNotifRequest() {
    const granted = await requestPermission()
    setPermStatus(getPermissionStatus())
  }

  async function handleSync() {
    setSyncing(true)
    setSyncMsg(null)
    try {
      await loadClients()
      setSyncMsg(`Synced ${clients.length} clients`)
    } catch {
      setSyncMsg('Sync failed — check your APPS_SCRIPT_URL in config.js')
    }
    setSyncing(false)
  }

  const configured = !!config.APPS_SCRIPT_URL

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Settings</div>
        <div className="page-sub">Agent CRM · v1.0</div>
      </div>

      <div style={{ padding: '0 20px' }}>

        {/* Connection status */}
        <div className="section-label">Google Sheets Connection</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', align: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 14 }}>Status</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: configured ? 'var(--success)' : 'var(--danger)' }}>
              {configured ? '● Connected' : '● Not configured'}
            </span>
          </div>
          {!configured && (
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 }}>
              Open <code style={{ background: 'var(--surface-2)', padding: '1px 5px', borderRadius: 4 }}>src/config.js</code> and paste your Google Apps Script Web App URL into <code style={{ background: 'var(--surface-2)', padding: '1px 5px', borderRadius: 4 }}>APPS_SCRIPT_URL</code>.
            </div>
          )}
          <button className="btn btn-ghost btn-full" onClick={handleSync} disabled={syncing || !configured}>
            {syncing ? 'Syncing…' : '↻ Sync Now'}
          </button>
          {syncMsg && <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8, textAlign: 'center' }}>{syncMsg}</div>}
        </div>

        {/* Notifications */}
        <div className="section-label">Push Notifications</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 14 }}>Permission</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: permStatus === 'granted' ? 'var(--success)' : 'var(--muted)' }}>
              {permStatus === 'granted' ? '● Enabled' : permStatus === 'denied' ? '● Blocked' : '● Not set'}
            </span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 }}>
            Notifications fire when you open the app on a day when a follow-up is due. For background alerts, install the app to your home screen first.
          </div>
          {permStatus !== 'granted' && permStatus !== 'denied' && (
            <button className="btn btn-primary btn-full" onClick={handleNotifRequest}>
              Enable Notifications
            </button>
          )}
          {permStatus === 'denied' && (
            <div style={{ fontSize: 13, color: 'var(--danger)' }}>
              Notifications are blocked. Go to your browser/phone settings to re-enable.
            </div>
          )}
        </div>

        {/* Install PWA */}
        <div className="section-label">Install App</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--text)' }}>iOS Safari:</strong> Tap the Share button → "Add to Home Screen"<br /><br />
            <strong style={{ color: 'var(--text)' }}>Android Chrome:</strong> Tap the menu (⋮) → "Add to Home Screen" or "Install App"<br /><br />
            Once installed, the app works offline and notifications are fully supported.
          </div>
        </div>

        {/* Agent info */}
        <div className="section-label">Agent</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 14 }}>{config.AGENT_NAME || 'Not set'}</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>{config.AGENCY_NAME || 'Not set'}</div>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{config.AGENT_PHONE || 'Phone not set'}</div>
        </div>

        {/* Stats */}
        <div className="section-label">Data</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
            <span style={{ color: 'var(--muted)' }}>Total clients</span>
            <span style={{ fontWeight: 600 }}>{clients.length}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: 'var(--muted)' }}>Cached locally</span>
            <span style={{ fontWeight: 600, color: 'var(--success)' }}>Yes</span>
          </div>
        </div>

      </div>
    </div>
  )
}
