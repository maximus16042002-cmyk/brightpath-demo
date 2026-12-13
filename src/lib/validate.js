import { SUBJECTS_BY_CLASS, SLOTS } from '../data/centre.js'

// Keep these limits in step with firestore.rules.
export const LIMITS = { nameMin: 2, nameMax: 60, messageMax: 500 }

export function normalisePhone(raw) {
  let digits = String(raw ?? '').replace(/[\s\-()]/g, '')
  if (digits.startsWith('+91')) digits = digits.slice(3)
  else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

export function validateEnquiry(input) {
  const errors = {}
  const parentName = String(input.parentName ?? '').trim().replace(/\s+/g, ' ')
  const phone = normalisePhone(input.phone)
  const classLevel = String(input.classLevel ?? '')
  const subject = String(input.subject ?? '')
  const slot = String(input.slot ?? '')
  const message = String(input.message ?? '').trim()

  if (parentName.length < LIMITS.nameMin) errors.parentName = 'Enter your name.'
  else if (parentName.length > LIMITS.nameMax) errors.parentName = `Keep the name under ${LIMITS.nameMax} characters.`

  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Enter a 10-digit mobile number, like 98450 12345.'

  if (!SUBJECTS_BY_CLASS[classLevel]) errors.classLevel = 'Choose your child’s class.'
  else if (!SUBJECTS_BY_CLASS[classLevel].includes(subject)) errors.subject = 'Choose a subject.'

  if (slot !== 'Any time' && !SLOTS.includes(slot)) errors.slot = 'Choose a time.'

  if (message.length > LIMITS.messageMax) errors.message = `Keep the note under ${LIMITS.messageMax} characters.`

  const ok = Object.keys(errors).length === 0
  return {
    ok,
    errors,
    value: ok ? { parentName, phone, classLevel, subject, slot, message } : null,
  }
}
