// Spreadsheet apps run cells that start with these characters as formulas,
// so a name like "=HYPERLINK(...)" typed into the form could do harm when the
// owner opens the export. Prefix them with a quote to keep them as text.
const FORMULA_START = /^[=+\-@\t\r]/

function cell(value) {
  let text = value == null ? '' : String(value)
  if (FORMULA_START.test(text)) text = `'${text}`
  if (/[",\n\r]/.test(text)) text = `"${text.replace(/"/g, '""')}"`
  return text
}

export function toCsv(rows, columns) {
  const header = columns.map((c) => cell(c.label)).join(',')
  const body = rows.map((row) => columns.map((c) => cell(c.get(row))).join(','))
  return [header, ...body].join('\r\n') + '\r\n'
}
