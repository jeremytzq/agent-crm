import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useClients } from '../store/ClientContext.jsx'
import { GradeTag, GradeSelector } from './GradeTag.jsx'
import { TEMPLATES } from './Templates.jsx'
import { config } from '../config.js'

export function ClientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { clients, editClient, removeClient } = useClients()
  const client = clients.find(c => String(c.id) === id)

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [showTemplates, setShowTemplates] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (client) setForm({ ...client })
  }, [client])

  if (!client) return (
    <div className="page">
      <div style={{ padding: 20 }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--muted)', fontSize: 14 }}>← Back</button>
        <div className="empty"><div className="empty-title">Client not found</div></div>
      </div>
    </div>
  )

  async function save() {
    setSaving(true)
    setSaveError('')
    try {
      await editClient(id, { ...form, updatedAt: new Date().toISOString() })
      setEditing(false)
    } catch (e) {
      setSaveError(e.message || 'Save failed. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function cancelEdit() {
    setForm({ ...client })
    setEditing(false)
    setSaveError('')
  }

  async function handleDelete() {
    await removeClient(id)
    navigate('/clients')
  }

  function openWhatsApp(template) {
    const phone = client.phone?.replace(/\D/g, '')
    const message = template.replace(/\[NAME\]/g, client.name || '')
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank')
    setShowTemplates(false)
  }

  function set(key, val) { setForm(f => ({ ...f, [key]: val })) }

  return (
    <div className="page">
      {/* Header */}
      <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--muted)', fontSize: 22, lineHeight: 1 }}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{client.name}</div>
          <GradeTag grade={client.grade} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {editing && (
            <button
              onClick={cancelEdit}
              className="btn btn-ghost"
              style={{ padding: '8px 12px', fontSize: 13, color: 'var(--muted)' }}
              disabled={saving}
            >
              Cancel
            </button>
          )}
          <button
            onClick={() => { if (editing) save(); else setEditing(true) }}
            className="btn btn-ghost"
            style={{ padding: '8px 16px', fontSize: 13 }}
            disabled={saving}
          >
            {saving ? '…' : editing ? 'Save' : 'Edit'}
          </button>
        </div>
      </div>

      {/* Save error */}
      {saveError && (
        <div style={{ margin: '10px 20px 0', padding: '10px 14px', background: '#FF4D4F22', border: '1px solid #FF4D4F', borderRadius: 8, color: '#FF4D4F', fontSize: 13 }}>
          {saveError}
        </div>
      )}

      <div style={{ padding: '20px 20px 0' }}>

        {/* WhatsApp CTA */}
        <button className="btn btn-wa" onClick={() => setShowTemplates(s => !s)}>
          💬 Send WhatsApp Message
        </button>

        {/* Template picker */}
        {showTemplates && (
          <div className="card" style={{ marginTop: 10, overflow: 'hidden' }}>
            {Object.entries(TEMPLATES).map(([stage, tmpl]) => (
              <div key={stage} onClick={() => openWhatsApp(tmpl.text)}
                style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                <div style={{ fontWeight: 600, fontSize: 14 }}>{stage}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2, lineHeight: 1.4 }}>
                  {tmpl.preview}
                </div>
              </div>
            ))}
            <div style={{ padding: '10px 16px', textAlign: 'center' }}>
              <button onClick={() => setShowTemplates(false)} style={{ fontSize: 13, color: 'var(--muted)' }}>Cancel</button>
            </div>
          </div>
        )}

        <div className="divider" />

        {/* Contact info */}
        <div className="section-label">Contact</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <Row label="Phone" value={client.phone} editing={editing}
            input={<input value={form.phone || ''} onChange={e => set('phone', e.target.value)} />} />
          <Row label="Email" value={client.email} editing={editing}
            input={<input value={form.email || ''} onChange={e => set('email', e.target.value)} />} />
          <Row label="Source" value={client.source} editing={editing}
            input={<input value={form.source || ''} onChange={e => set('source', e.target.value)} />} last />
        </div>

        {/* Property interest */}
        <div className="section-label">Interest</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <Row label="Property" value={client.propertyInterest} editing={editing}
            input={<input value={form.propertyInterest || ''} onChange={e => set('propertyInterest', e.target.value)} />} />
          <Row label="Budget" value={client.budget} editing={editing}
            input={<input value={form.budget || ''} onChange={e => set('budget', e.target.value)} />} last />
        </div>

        {/* Grade */}
        {editing ? (
          <GradeSelector value={form.grade} onChange={g => set('grade', g)} />
        ) : null}

        {/* Follow-up */}
        <div className="section-label">Follow-Up</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          <Row label="Next Follow-Up" value={client.followUpDate} editing={editing}
            input={<input type="date" value={form.followUpDate || ''} onChange={e => set('followUpDate', e.target.value)} style={{ colorScheme: 'dark' }} />} last />
        </div>

        {/* Notes */}
        <div className="section-label">Notes / Talking Points</div>
        <div className="card card-p" style={{ marginBottom: 16 }}>
          {editing ? (
            <textarea
              value={form.notes || ''}
              onChange={e => set('notes', e.target.value)}
              placeholder="Key talking points, objections raised, preferences, anything useful..."
              style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--text)', resize: 'vertical', minHeight: 120, fontSize: 14, lineHeight: 1.6 }}
            />
          ) : (
            <div style={{ fontSize: 14, color: client.notes ? 'var(--text)' : 'var(--muted)', lineHeight: 1.6, whiteSpace: 'pre-wrap', minHeight: 40 }}>
              {client.notes || 'No notes yet. Tap Edit to add talking points.'}
            </div>
          )}
        </div>

        {/* Danger zone */}
        <div className="divider" />
        {!confirmDelete ? (
          <button className="btn btn-danger btn-full" onClick={() => setConfirmDelete(true)}>Delete Client</button>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmDelete(false)}>Cancel</button>
            <button className="btn btn-danger" style={{ flex: 1 }} onClick={handleDelete}>Confirm Delete</button>
          </div>
        )}
        <div style={{ height: 24 }} />
      </div>
    </div>
  )
}

function Row({ label, value, editing, input, last }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: last ? 0 : 12, marginBottom: last ? 0 : 12, borderBottom: last ? 'none' : '1px solid var(--border)', gap: 12 }}>
      <span style={{ fontSize: 13, color: 'var(--muted)', flexShrink: 0 }}>{label}</span>
      {editing
        ? <div style={{ flex: 1, textAlign: 'right', background: 'var(--surface-2)', borderRadius: 6, padding: '4px 10px', border: '1px solid var(--border)' }}>{input}</div>
        : <span style={{ fontSize: 14, fontWeight: 500, color: value ? 'var(--text)' : 'var(--muted)', textAlign: 'right' }}>{value || '—'}</span>
      }
    </div>
  )
}
