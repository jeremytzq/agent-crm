// ─────────────────────────────────────────────
//  AGENT CRM — Configuration
//  Edit these values to set up your own instance
// ─────────────────────────────────────────────

export const config = {
  // Paste your Google Apps Script Web App URL here after deploying Code.gs
  APPS_SCRIPT_URL: '',

  // Your display name shown in the app
  AGENT_NAME: 'Your Name',

  // Your agency name
  AGENCY_NAME: 'PropNex Realty',

  // Your WhatsApp number — country code + number, no + or spaces (e.g. 6591234567)
  AGENT_PHONE: '',

  // App accent colour (hex). Default: amber
  ACCENT_COLOR: '#E88C30',
}

// Grade definitions — shown as tooltips in the app
export const GRADE_DEFINITIONS = {
  A: {
    label: 'Urgent & Motivated',
    color: '#4CAF7D',
    description: 'Has a clear timeline AND strong intent to buy. Priority follow-up — these clients close.',
  },
  B: {
    label: 'Urgent, Not Motivated',
    color: '#E88C30',
    description: 'Time pressure exists (lease expiry, ABSD deadline, etc.) but buyer is still hesitant or uncommitted. Needs education and trust-building.',
  },
  C: {
    label: 'Not Urgent or Motivated',
    color: '#8A8FA8',
    description: 'Just browsing or early-stage. No clear timeline or strong intent. Nurture slowly — touch base monthly.',
  },
}

// Lead source options
export const SOURCE_OPTIONS = [
  'Instagram', 'Facebook', 'RedNote', 'YouTube', 'Referral',
  'PropNex', 'Website', 'Open House', 'Cold Call', 'WhatsApp', 'Other',
]

// Property interest options
export const PROPERTY_OPTIONS = [
  'HDB Resale', 'HDB BTO', 'Private Condo', 'Landed',
  'Industrial B1', 'Industrial B2', 'Commercial', 'Not sure yet',
]
