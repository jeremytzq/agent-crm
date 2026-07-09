import { useState } from 'react'
import { config } from '../config.js'

export const TEMPLATES = {
  'First Response': {
    preview: 'Thanks for reaching out! Happy to help…',
    text: `Hi [NAME], thanks for reaching out! I'm ${config.AGENT_NAME || 'Jeremy'} from ${config.AGENCY_NAME || 'PropNex'}.

Happy to help. Quick question — are you looking more for own stay or investment, and roughly what's your budget range?

That'll help me shortlist the right options for you.`,
  },
  'Listings Sent': {
    preview: "Here are some options I've shortlisted for you…",
    text: `Hi [NAME], here are the options I've shortlisted based on what you're looking for.

If I had to pick one to look at first, I'd say [PROPERTY] — [REASON].

Let me know which ones interest you and we can arrange viewings. What are your thoughts?`,
  },
  'Post-Viewing (Interested)': {
    preview: 'My honest take on what we saw today…',
    text: `Hi [NAME], thanks for viewing with me today.

My honest take: [ASSESSMENT].

If this feels right, I'd suggest not waiting too long — [REASON].

What are your thoughts?`,
  },
  'Soft Check-In': {
    preview: 'Just checking — did you get a chance to look through…',
    text: `Hi [NAME], just checking — did you get a chance to look through the options I sent?

No rush, just want to make sure nothing got buried.`,
  },
  'Gone Quiet': {
    preview: "It's been a couple of weeks — hope all's well…",
    text: `Hi [NAME], it's been a couple of weeks — hope all's well.

Still actively looking, or has your timeline shifted a bit?

Either way, no pressure. Happy to pick up whenever it makes sense for you.`,
  },
  'Value-Add / Market Update': {
    preview: 'Thought of you when I saw this…',
    text: `Hi [NAME], thought of you when I saw this —

[INSIGHT OR MARKET UPDATE]

Not pushing anything, just thought it might be useful for your planning. Happy to chat if you want the full picture.`,
  },
  'Cold Re-engagement': {
    preview: 'Been a while! Just checking if property is still on your radar…',
    text: `Hi [NAME], Jeremy here — it's been a while since we last spoke.

Just checking in to see if property is still on your radar. The market has moved a bit since we last talked, and there are some things worth knowing depending on what you're after.

Happy to catch up if you're still exploring. No pressure either way.`,
  },
  'Post-Sale': {
    preview: 'Congrats again — really glad we got this one across the line!',
    text: `Hi [NAME], congratulations again — really glad we got this one across the line!

Let me know if you need anything during handover. I'll check in with you in a few months to see how everything's settled.

And if you know anyone looking to buy, sell, or invest — I'd love an introduction. I'll take good care of them.`,
  },
}

export function Templates() {
  const [copied, setCopied] = useState(null)
  const [previewName, setPreviewName] = useState('')
  const [expanded, setExpanded] = useState(null)

  function copyText(stage, text) {
    const final = previewName ? text.replace(/\[NAME\]/g, previewName) : text
    navigator.clipboard?.writeText(final)
    setCopied(stage)
    setTimeout(() => setCopied(null), 2000)
  }

  function openWhatsApp(text) {
    const final = previewName ? text.replace(/\[NAME\]/g, previewName) : text
    const phone = config.AGENT_PHONE
    const url = phone
      ? `https://wa.me/?text=${encodeURIComponent(final)}`
      : `https://wa.me/?text=${encodeURIComponent(final)}`
    window.open(url, '_blank')
  }

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Templates</div>
        <div className="page-sub">WhatsApp message templates · tap to expand</div>
      </div>

      {/* Name preview */}
      <div style={{ padding: '0 20px 16px' }}>
        <input
          value={previewName} onChange={e => setPreviewName(e.target.value)}
          placeholder="Enter client name to preview personalised message…"
          style={{
            width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '11px 14px', color: 'var(--text)', fontSize: 14,
          }}
        />
      </div>

      {/* Templates */}
      <div style={{ padding: '0 20px' }}>
        {Object.entries(TEMPLATES).map(([stage, tmpl]) => {
          const isOpen = expanded === stage
          const preview = previewName
            ? tmpl.text.replace(/\[NAME\]/g, previewName)
            : tmpl.text
          return (
            <div key={stage} className="card" style={{ marginBottom: 10, overflow: 'hidden' }}>
              <div
                onClick={() => setExpanded(isOpen ? null : stage)}
                style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{stage}</div>
                  {!isOpen && <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{tmpl.preview}</div>}
                </div>
                <span style={{ color: 'var(--muted)', fontSize: 18, transform: isOpen ? 'rotate(90deg)' : '', transition: 'transform 0.2s' }}>›</span>
              </div>

              {isOpen && (
                <div style={{ borderTop: '1px solid var(--border)' }}>
                  <div style={{ padding: '14px 16px', fontSize: 13, color: 'var(--text)', lineHeight: 1.7, whiteSpace: 'pre-wrap', background: 'var(--surface-2)' }}>
                    {preview}
                  </div>
                  <div style={{ padding: '12px 16px', display: 'flex', gap: 8 }}>
                    <button
                      className="btn btn-ghost"
                      style={{ flex: 1, fontSize: 13 }}
                      onClick={() => copyText(stage, tmpl.text)}
                    >
                      {copied === stage ? '✓ Copied' : 'Copy'}
                    </button>
                    <button
                      className="btn btn-wa"
                      style={{ flex: 2, fontSize: 13, padding: '12px 16px' }}
                      onClick={() => openWhatsApp(tmpl.text)}
                    >
                      💬 Open in WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
