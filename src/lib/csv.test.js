import { describe, expect, it } from 'vitest'
import { toCsv } from './csv.js'

const cols = [
  { label: 'Name', get: (r) => r.name },
  { label: 'Note', get: (r) => r.note },
]

describe('toCsv', () => {
  it('writes a header and one line per row', () => {
    expect(toCsv([{ name: 'Meena', note: 'hi' }], cols)).toBe('Name,Note\r\nMeena,hi\r\n')
  })

  it('quotes commas, quotes and new lines', () => {
    const out = toCsv([{ name: 'Rao, K.', note: 'said "ok"\nthen left' }], cols)
    expect(out).toBe('Name,Note\r\n"Rao, K.","said ""ok""\nthen left"\r\n')
  })

  it('stops spreadsheet formulas from running', () => {
    const out = toCsv([{ name: '=HYPERLINK("http://x")', note: '+1' }], cols)
    expect(out).toBe('Name,Note\r\n"\'=HYPERLINK(""http://x"")",\'+1\r\n')
  })

  it('writes empty cells for missing values', () => {
    expect(toCsv([{ name: 'A' }], cols)).toBe('Name,Note\r\nA,\r\n')
  })
})
