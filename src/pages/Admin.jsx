import { useCallback, useEffect, useState } from 'react'
import { listEnquiries, mode, setStatus, signIn, signOutUser, watchUser } from '../lib/store.js'
import { toCsv } from '../lib/csv.js'

const dateFmt = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

const CSV_COLUMNS = [
  { label: 'Received', get: (e) => (e.createdAt ? dateFmt.format(e.createdAt) : '') },
  { label: 'Name', get: (e) => e.parentName },
  { label: 'Phone', get: (e) => e.phone },
  { label: 'Class', get: (e) => e.classLevel },
  { label: 'Subject', get: (e) => e.subject },
  { label: 'Preferred time', get: (e) => e.slot },
  { label: 'Note', get: (e) => e.message },
  { label: 'Status', get: (e) => e.status },
]

function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email, password)
    } catch {
      setError('That email and password don’t match a staff account.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-16">
      <h1 className="text-3xl">Staff login</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="block font-bold text-ink-deep">
            Email
          </label>
          <input id="email" type="email" autoComplete="username" className="field mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="password" className="block font-bold text-ink-deep">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className="field mt-1.5"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && (
          <p role="alert" className="text-sm font-bold text-[#b52f2b]">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </div>
  )
}

function Enquiries({ user }) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('new')

  const load = useCallback(async () => {
    setError('')
    try {
      setRows(await listEnquiries())
    } catch (err) {
      console.error(err)
      setError(
        err?.code === 'permission-denied'
          ? 'This account isn’t on the staff list, so it can’t see enquiries.'
          : 'Enquiries didn’t load. Check your connection and refresh.',
      )
      setRows([])
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function toggle(row) {
    const next = row.status === 'contacted' ? 'new' : 'contacted'
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, status: next } : r)))
    try {
      await setStatus(row.id, next)
    } catch (err) {
      console.error(err)
      setError('That change didn’t save. Refresh and try again.')
      load()
    }
  }

  function exportCsv() {
    const blob = new Blob([toCsv(rows, CSV_COLUMNS)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = Object.assign(document.createElement('a'), { href: url, download: `enquiries-${new Date().toISOString().slice(0, 10)}.csv` })
    a.click()
    URL.revokeObjectURL(url)
  }

  const shown = (rows ?? []).filter((r) => filter === 'all' || r.status === filter)
  const newCount = (rows ?? []).filter((r) => r.status === 'new').length

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl">Enquiries</h1>
          <p className="mt-1 text-graphite/80">
            {mode === 'demo' ? 'Demo mode: these are saved only in this browser.' : `Logged in as ${user.email}`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-quiet" onClick={load}>
            Refresh
          </button>
          <button type="button" className="btn btn-quiet" onClick={exportCsv} disabled={!rows?.length}>
            Download CSV
          </button>
          {mode === 'firebase' && (
            <button type="button" className="btn btn-quiet" onClick={signOutUser}>
              Log out
            </button>
          )}
        </div>
      </div>

      <fieldset className="mt-8 flex flex-wrap gap-2">
        <legend className="sr-only">Show</legend>
        {[
          ['new', `New (${newCount})`],
          ['contacted', 'Contacted'],
          ['all', 'All'],
        ].map(([value, label]) => (
          <label
            key={value}
            className={`cursor-pointer rounded-full border px-4 py-1.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ink ${filter === value ? 'border-ink bg-ink text-white' : 'border-rule bg-white'}`}
          >
            <input type="radio" name="filter" value={value} checked={filter === value} onChange={() => setFilter(value)} className="sr-only" />
            {label}
          </label>
        ))}
      </fieldset>

      {error && (
        <p role="alert" className="mt-6 rounded-md border border-margin bg-[#fdf0ef] p-3">
          {error}
        </p>
      )}

      {rows === null ? (
        <p className="mt-8">Loading enquiries…</p>
      ) : shown.length === 0 ? (
        <p className="mt-8 max-w-[60ch]">
          {filter === 'new'
            ? 'No new enquiries. New requests from the “Book a free demo class” form show up here.'
            : 'Nothing here yet.'}
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {shown.map((r) => (
            <li key={r.id} className="grid gap-3 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="font-bold text-ink-deep">
                  {r.parentName}{' '}
                  <a href={`tel:+91${r.phone}`} className="font-normal text-ink underline underline-offset-2">
                    {r.phone}
                  </a>
                </p>
                <p>
                  Class {r.classLevel} {r.subject}, {r.slot}
                </p>
                {r.message && <p className="mt-1 max-w-[65ch] text-graphite/90">“{r.message}”</p>}
                <p className="mt-1 text-sm text-graphite/70">{r.createdAt ? dateFmt.format(r.createdAt) : 'Just now'}</p>
              </div>
              <button type="button" className={`btn ${r.status === 'contacted' ? 'btn-quiet' : 'btn-primary'}`} onClick={() => toggle(r)}>
                {r.status === 'contacted' ? 'Mark as new' : 'Mark as contacted'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Admin() {
  const [user, setUser] = useState(undefined)

  useEffect(() => watchUser(setUser), [])

  if (user === undefined) return <p className="mx-auto max-w-5xl px-5 py-16">Checking login…</p>
  if (!user) return <SignIn />
  return <Enquiries user={user} />
}
