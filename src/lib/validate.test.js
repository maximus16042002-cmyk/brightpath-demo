import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { normalisePhone, validateEnquiry } from './validate.js'
import { CLASSES, SLOTS, SUBJECTS_BY_CLASS } from '../data/centre.js'

const good = {
  parentName: '  Meena   Raghavan ',
  phone: '+91 98450 12345',
  classLevel: '10',
  subject: 'Maths',
  slot: '4:00 to 5:30 pm',
  message: '',
}

describe('normalisePhone', () => {
  it.each([
    ['98450 12345', '9845012345'],
    ['+91-98450-12345', '9845012345'],
    ['919845012345', '9845012345'],
    ['09845012345', '9845012345'],
    ['(984) 501 2345', '9845012345'],
  ])('%s -> %s', (raw, want) => {
    expect(normalisePhone(raw)).toBe(want)
  })
})

describe('validateEnquiry', () => {
  it('accepts a complete form and tidies it', () => {
    const r = validateEnquiry(good)
    expect(r.ok).toBe(true)
    expect(r.value).toEqual({ ...good, parentName: 'Meena Raghavan', phone: '9845012345' })
  })

  it('accepts "Any time"', () => {
    expect(validateEnquiry({ ...good, slot: 'Any time' }).ok).toBe(true)
  })

  it.each([
    ['parentName', { parentName: 'A' }],
    ['parentName', { parentName: 'x'.repeat(61) }],
    ['phone', { phone: '12345' }],
    ['phone', { phone: '5845012345' }],
    ['classLevel', { classLevel: '7' }],
    ['subject', { classLevel: '8', subject: 'Physics' }],
    ['slot', { slot: '9:00 pm' }],
    ['message', { message: 'x'.repeat(501) }],
  ])('rejects a bad %s', (field, patch) => {
    const r = validateEnquiry({ ...good, ...patch })
    expect(r.ok).toBe(false)
    expect(r.errors[field]).toBeTruthy()
    expect(r.value).toBeNull()
  })
})

describe('firestore.rules', () => {
  const rules = readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8')
  const listAfter = (name) => {
    const m = rules.match(new RegExp(`d\\.${name} in \\[([^\\]]*)\\]`))
    return m[1].split(',').map((s) => s.trim().replace(/^'|'$/g, ''))
  }

  it('allows the same classes, subjects and times as the form', () => {
    const allSubjects = [...new Set(Object.values(SUBJECTS_BY_CLASS).flat())]
    expect(listAfter('classLevel').sort()).toEqual([...CLASSES].sort())
    expect(listAfter('subject').sort()).toEqual(allSubjects.sort())
    expect(listAfter('slot').sort()).toEqual(['Any time', ...SLOTS].sort())
  })
})
