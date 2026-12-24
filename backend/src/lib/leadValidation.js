// Server-side validation for the carrier lead form. Independent of the frontend's checks:
// never trust the browser. Returns { value } (cleaned, safe to store) or { fields } (errors by field name).

export const EQUIPMENT = ['Dry van', 'Reefer', 'Flatbed', 'Hotshot', 'Box truck', 'Power only', 'Other']
export const SOURCES = ['home', 'contact']

const MC_DOT = /^(MC|DOT|MC#|DOT#)?[\s#-]*\d{4,8}$/i

// Collapse whitespace and strip control characters from free text.
const clean = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim() : '')
// Keep line breaks in the message, drop other control characters.
const cleanMultiline = (v) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').trim() : '')

export function validateLead(body) {
  const b = body && typeof body === 'object' ? body : {}
  const fields = {}

  const name = clean(b.name)
  if (!name) fields.name = 'Please enter your name.'
  else if (name.length > 120) fields.name = 'Name is too long.'

  const phone = clean(b.phone)
  const digits = phone.replace(/\D/g, '')
  if (!phone) fields.phone = 'Please enter a phone number.'
  else if (phone.length > 30) fields.phone = 'Phone number is too long.'
  else if (!/^[\d\s().+-]+$/.test(phone) || digits.length < 10 || digits.length > 15) fields.phone = 'Enter a 10-digit phone number.'

  const mcdot = clean(b.mcdot).toUpperCase()
  if (mcdot.length > 30) fields.mcdot = 'MC or DOT number is too long.'
  else if (mcdot && !MC_DOT.test(mcdot)) fields.mcdot = 'Use digits, like MC 123456 or DOT 1234567.'

  const equipment = clean(b.equipment)
  if (!equipment) fields.equipment = 'Choose your equipment.'
  else if (!EQUIPMENT.includes(equipment)) fields.equipment = 'Choose one of the listed equipment types.'

  const trucksRaw = clean(String(b.trucks ?? ''))
  const trucks = Number(trucksRaw)
  if (!trucksRaw) fields.trucks = 'How many trucks do you run?'
  else if (!/^\d+$/.test(trucksRaw) || trucks < 1 || trucks > 500) fields.trucks = 'Enter a number from 1 to 500.'

  const lanes = clean(b.lanes)
  if (lanes.length > 200) fields.lanes = 'Preferred lanes is too long.'

  const message = cleanMultiline(b.message)
  if (message.length > 2000) fields.message = 'Message is too long.'

  const source = SOURCES.includes(b.source) ? b.source : null
  if (!source) fields.source = 'Unknown form.'

  if (Object.keys(fields).length) return { fields }
  return {
    value: {
      source,
      name,
      phone,
      mc_dot: mcdot || null,
      equipment,
      trucks,
      lanes: lanes || null,
      message: message || null,
    },
  }
}

// Honeypot: real visitors never see this field, so any content means a bot.
export const isHoneypotTripped = (body) => typeof body?.website === 'string' && body.website.trim() !== ''
