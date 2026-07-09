import { useState } from 'react'
import { GRADE_DEFINITIONS } from '../config.js'

export function GradeTag({ grade, size = 'md' }) {
  const def = GRADE_DEFINITIONS[grade] || GRADE_DEFINITIONS.C
  const fontSize = size === 'sm' ? '11px' : '12px'
  return (
    <span className="tag" style={{ background: `${def.color}22`, color: def.color, fontSize }}>
      {grade} · {def.label}
    </span>
  )
}

export function GradeSelector({ value, onChange }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="field">
      <label>Client Grade
        <span className="tooltip-wrap" style={{ marginLeft: 6, cursor: 'help' }}>
          <span style={{ fontSize: 12, color: 'var(--muted)', border: '1px solid var(--border)', borderRadius: '50%', width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>?</span>
          <span className="tooltip">
            <strong>A – Urgent & Motivated:</strong> Clear timeline + strong intent. Close these.<br /><br />
            <strong>B – Urgent, Not Motivated:</strong> Time pressure exists but still hesitant. Educate and build trust.<br /><br />
            <strong>C – Not Urgent or Motivated:</strong> Early stage, just browsing. Nurture monthly.
          </span>
        </span>
      </label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {Object.entries(GRADE_DEFINITIONS).map(([g, def]) => (
          <button
            key={g}
            type="button"
            onClick={() => onChange(g)}
            style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: value === g ? `${def.color}33` : 'var(--surface-2)',
              color: value === g ? def.color : 'var(--muted)',
              border: `1.5px solid ${value === g ? def.color : 'var(--border)'}`,
              cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            {g} · {def.label}
          </button>
        ))}
      </div>
    </div>
  )
}
