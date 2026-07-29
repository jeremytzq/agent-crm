// ─────────────────────────────────────────────────────────────
//  Agent CRM — Google Apps Script Backend
//  Deploy as: Web App → Execute as: Me → Access: Anyone
// ─────────────────────────────────────────────────────────────

const SHEET_NAME = 'Clients'

const COLS = {
  id: 0,
  name: 1,
  phone: 2,
  email: 3,
  source: 4,
  grade: 5,
  status: 6,
  propertyInterest: 7,
  budget: 8,
  followUpDate: 9,
  notes: 10,
  createdAt: 11,
  updatedAt: 12,
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
    sheet.appendRow(Object.keys(COLS))
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, Object.keys(COLS).length).setFontWeight('bold')
  }
  return sheet
}

function rowToClient(row) {
  const obj = {}
  Object.entries(COLS).forEach(([key, idx]) => { obj[key] = row[idx] || '' })
  // Ensure id is always a string
  obj.id = String(obj.id)
  return obj
}

function clientToRow(client) {
  return Object.keys(COLS).map(key => client[key] || '')
}

function doGet(e) {
  const action = e.parameter.action

  if (action === 'getAll') {
    const sheet = getSheet()
    const rows = sheet.getDataRange().getValues().slice(1)
    const clients = rows.map(rowToClient).filter(c => c.id)
    return json({ clients })
  }

  if (action === 'getOne') {
    const sheet = getSheet()
    const rows = sheet.getDataRange().getValues().slice(1)
    const row = rows.find(r => String(r[COLS.id]) === e.parameter.id)
    if (!row) return json({ error: 'Not found' })
    return json({ client: rowToClient(row) })
  }

  if (action === 'create') {
    const data = JSON.parse(e.parameter.data || '{}')
    const sheet = getSheet()
    const client = {
      id: data.id || Date.now().toString(),
      name: data.name || '',
      phone: data.phone || '',
      email: data.email || '',
      source: data.source || '',
      grade: data.grade || 'C',
      status: data.status || 'Active',
      propertyInterest: data.propertyInterest || '',
      budget: data.budget || '',
      followUpDate: data.followUpDate || '',
      notes: data.notes || '',
      createdAt: data.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    sheet.appendRow(clientToRow(client))
    return json({ client })
  }

  if (action === 'update') {
    const id = e.parameter.id
    const updates = JSON.parse(e.parameter.data || '{}')
    const sheet = getSheet()
    const data = sheet.getDataRange().getValues()
    const rowIdx = data.slice(1).findIndex(r => String(r[COLS.id]) === id)
    if (rowIdx === -1) return json({ error: 'Not found' })

    const existing = rowToClient(data[rowIdx + 1])
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() }
    sheet.getRange(rowIdx + 2, 1, 1, Object.keys(COLS).length).setValues([clientToRow(updated)])
    return json({ client: updated })
  }

  if (action === 'delete') {
    const id = e.parameter.id
    const sheet = getSheet()
    const data = sheet.getDataRange().getValues()
    const rowIdx = data.slice(1).findIndex(r => String(r[COLS.id]) === id)
    if (rowIdx === -1) return json({ error: 'Not found' })
    sheet.deleteRow(rowIdx + 2)
    return json({ success: true })
  }

  return json({ error: 'Unknown action' })
}

function json(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
}
