import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClients } from '../store/ClientContext.jsx'
import { GradeSelector } from './GradeTag.jsx'
import { SOURCE_OPTIONS, PROPERTY_OPTIONS } from '../config.js'

export function AddClient() {
  const navigate = useNavigate()
  const { addClient } = useClients()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({
    name: '', phone: '', email: '', source: '',
    grade: 'B', propertyInterest: '', budget: '',
    followUpDate: '', notes: '',
  })

  function set(key, val) { setForm(f => ({ ...f, [key]: val })) }

  async function submit(e) {
    e.preventDefault()
    if (!form.name.trim()) { setError('Name is required'); return }
    if (!form.phone.trim()) { setError('Phone is required'); return }
    setSaving(true)
    setError(null)
    try {
      const client = await addClient({
        ...form,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      navigate(`/clients/${client?.id || ''}`, { replace: true })
    } catch (e) {
      setError(e.message)
      setSaving(false)
    }
  }

  return (
    <div className="page">
      <div style={{ padding: '20px 20px 0', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--muted)', fontSize: 22, lineHeight: 1 }}>←</button>
        <div className="page-title">Add Client</div>
      </div>

      <form onSubmit={submit} style={{ padding: '16px 20px' }}>

        {error && (
          <div style={{ background: 'rgba(224,92,92,0.12)', border: '1px solid var(--danger)', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: 'var(--danger)', marginBottom: 16 }}>
            {error}
          </div>
        )}

        <div className="field">
          <label>Full Name *</label>
          <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Sarah Lim" autoFocus />
        </div>

        <div className="field">
          <label>WhatsApp / Phone *</label>
          <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="e.g. 6591234567" type="tel" />
        </div>

        <div className="field">
          <label>Email</label>
          <input value={form.email} onChange={e => set('email', e.target.value)} placeholder="optional" type="email" />
        </div>

        <div className="field">
          <label>Lead Source</label>
          <select value={form.source} onChange={e => set('source', e.target.value)}>
            <option value="">Select source…</option>
            {SOURCE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <GradeSelector value={form.grade} onChange={g => set('grade', g)} />

        <div className="field">
          <label>Property Interest</label>
          <select value={form.propertyInterest} onChange={e => set('propertyInterest', e.target.value)}>
            <option value="">Select type…</option>
            {PROPERTY_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Budget</label>
          <input value={form.budget} onChange={e => set('budget', e.target.value)} placeholder="e.g. $1M–$1.5M" />
        </div>

        <div className="field">
          <label>Next Follow-Up Date</label>
          <input type="date" value={form.followUpDate} onChange={e => set('followUpDate', e.target.value)} style={{ colorScheme: 'dark' }} />
        </div>

        <div className="field">
          <label>Notes / Talking Points</label>
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Key points, requirements, what they said..." />
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={saving}>
          {saving ? 'Saving…' : 'Add Client'}
        </button>
      </form>
    </div>
  )
}
