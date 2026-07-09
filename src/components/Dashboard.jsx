import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClients } from '../store/ClientContext.jsx'
import { GRADE_DEFINITIONS } from '../config.js'
import { GradeTag } from './GradeTag.jsx'

function StatCard({ label, value, color }) {
  return (
    <div className="card card-p" style={{ flex: 1, textAlign: 'center' }}>
      <div style={{ fontSize: 26, fontWeight: 700, color: color || 'var(--text)' }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
    </div>
  )
}

export function Dashboard() {
  const { clients, loading } = useClients()
  const navigate = useNavigate()

  const today = new Date().toISOString().split('T')[0]

  const stats = useMemo(() => {
    const counts = { A: 0, B: 0, C: 0 }
    clients.forEach(c => { if (counts[c.grade] !== undefined) counts[c.grade]++ })
    return counts
  }, [clients])

  const dueToday = useMemo(() =>
    clients.filter(c => c.followUpDate === today),
  [clients, today])

  const recentClients = useMemo(() =>
    [...clients].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 5),
  [clients])

  return (
    <div className="page">
      <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-sub">{clients.length} clients total</div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/clients/add')} style={{ padding: '10px 16px', fontSize: 13 }}>
          + Add Client
        </button>
      </div>

      {/* Grade breakdown */}
      <div style={{ padding: '0 20px 16px', display: 'flex', gap: 8 }}>
        {Object.entries(GRADE_DEFINITIONS).map(([g, def]) => (
          <StatCard key={g} label={def.label} value={stats[g]} color={def.color} />
        ))}
      </div>

      {/* Today's follow-ups */}
      <div style={{ padding: '0 20px 16px' }}>
        <div className="section-label">Follow Up Today{dueToday.length > 0 && <span style={{ color: 'var(--accent)', marginLeft: 6 }}>{dueToday.length}</span>}</div>
        {loading && <div className="spinner" />}
        {!loading && dueToday.length === 0 && (
          <div className="card card-p" style={{ color: 'var(--muted)', fontSize: 14 }}>
            Nothing due today.
          </div>
        )}
        {dueToday.map(client => (
          <ClientRow key={client.id} client={client} onClick={() => navigate(`/clients/${client.id}`)} />
        ))}
      </div>

      {/* Recent clients */}
      <div style={{ padding: '0 20px 16px' }}>
        <div className="section-label">Recent</div>
        {recentClients.map(client => (
          <ClientRow key={client.id} client={client} onClick={() => navigate(`/clients/${client.id}`)} />
        ))}
      </div>
    </div>
  )
}

function ClientRow({ client, onClick }) {
  return (
    <div className="card card-p" onClick={onClick} style={{ marginBottom: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{
        width: 40, height: 40, borderRadius: '50%', background: 'var(--surface-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, fontWeight: 700, color: 'var(--accent)', flexShrink: 0,
      }}>
        {(client.name || '?')[0].toUpperCase()}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 15 }}>{client.name}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {client.propertyInterest || client.phone}
        </div>
      </div>
      <GradeTag grade={client.grade} size="sm" />
    </div>
  )
}
