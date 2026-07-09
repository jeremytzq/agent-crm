import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClients } from '../store/ClientContext.jsx'
import { GradeTag } from './GradeTag.jsx'
import { GRADE_DEFINITIONS } from '../config.js'

const GRADES = ['All', 'A', 'B', 'C']

export function ClientList() {
  const { clients, loading } = useClients()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filterGrade, setFilterGrade] = useState('All')

  const filtered = useMemo(() => {
    return clients
      .filter(c => filterGrade === 'All' || c.grade === filterGrade)
      .filter(c => {
        if (!search) return true
        const q = search.toLowerCase()
        return (c.name || '').toLowerCase().includes(q) ||
          (c.phone || '').includes(q) ||
          (c.propertyInterest || '').toLowerCase().includes(q)
      })
      .sort((a, b) => {
        const order = { A: 0, B: 1, C: 2 }
        return (order[a.grade] ?? 3) - (order[b.grade] ?? 3)
      })
  }, [clients, search, filterGrade])

  return (
    <div className="page">
      <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Clients</div>
          <div className="page-sub">{filtered.length} of {clients.length}</div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/clients/add')} style={{ padding: '10px 16px', fontSize: 13 }}>
          + Add
        </button>
      </div>

      {/* Search */}
      <div style={{ padding: '0 20px 12px' }}>
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search name, phone, interest..."
          style={{
            width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '11px 14px', color: 'var(--text)', fontSize: 14,
          }}
        />
      </div>

      {/* Grade filter */}
      <div style={{ padding: '0 20px 16px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {GRADES.map(g => {
          const def = GRADE_DEFINITIONS[g]
          const active = filterGrade === g
          return (
            <button key={g} onClick={() => setFilterGrade(g)} style={{
              flexShrink: 0, padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600,
              background: active ? (def ? `${def.color}33` : 'var(--accent-dim)') : 'var(--surface)',
              color: active ? (def?.color || 'var(--accent)') : 'var(--muted)',
              border: `1.5px solid ${active ? (def?.color || 'var(--accent)') : 'var(--border)'}`,
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
              {g === 'All' ? 'All' : `${g} · ${def.label}`}
            </button>
          )
        })}
      </div>

      {/* List */}
      <div style={{ padding: '0 20px' }}>
        {loading && <div className="spinner" />}
        {!loading && filtered.length === 0 && (
          <div className="empty">
            <div className="empty-icon">👥</div>
            <div className="empty-title">{search || filterGrade !== 'All' ? 'No results' : 'No clients yet'}</div>
            <div style={{ fontSize: 14, marginTop: 8 }}>
              {search || filterGrade !== 'All' ? 'Try a different search or filter' : 'Add your first client to get started'}
            </div>
          </div>
        )}
        {filtered.map(client => (
          <ClientCard key={client.id} client={client} onClick={() => navigate(`/clients/${client.id}`)} />
        ))}
      </div>
    </div>
  )
}

function ClientCard({ client, onClick }) {
  const today = new Date().toISOString().split('T')[0]
  const isDue = client.followUpDate === today
  const isOverdue = client.followUpDate && client.followUpDate < today

  return (
    <div className="card card-p" onClick={onClick} style={{ marginBottom: 10, cursor: 'pointer' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%', background: 'var(--surface-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 700, color: 'var(--accent)', flexShrink: 0,
        }}>
          {(client.name || '?')[0].toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>{client.name}</span>
            <GradeTag grade={client.grade} size="sm" />
          </div>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{client.phone}</div>
          {client.propertyInterest && (
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 1 }}>
              {client.propertyInterest}{client.budget ? ` · ${client.budget}` : ''}
            </div>
          )}
          {client.followUpDate && (
            <div style={{
              fontSize: 12, marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4,
              color: isOverdue ? 'var(--danger)' : isDue ? 'var(--success)' : 'var(--muted)',
              background: isOverdue ? 'rgba(224,92,92,0.1)' : isDue ? 'rgba(76,175,125,0.1)' : 'transparent',
              padding: isDue || isOverdue ? '2px 8px' : 0, borderRadius: 20,
            }}>
              {isOverdue ? '⚠ Overdue' : isDue ? '● Due today' : '○'} {client.followUpDate}
            </div>
          )}
        </div>
      </div>
      {client.notes && (
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--muted)', borderTop: '1px solid var(--border)', paddingTop: 10, lineHeight: 1.5 }}>
          {client.notes.length > 100 ? client.notes.slice(0, 100) + '…' : client.notes}
        </div>
      )}
    </div>
  )
}
