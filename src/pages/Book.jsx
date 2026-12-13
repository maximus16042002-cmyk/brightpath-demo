import { useId, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { SLOTS, SUBJECTS_BY_CLASS, CLASSES, batchesFor } from '../data/centre.js'
import { validateEnquiry, LIMITS } from '../lib/validate.js'
import { addEnquiry, mode } from '../lib/store.js'

function initialForm(params) {
  const classLevel = CLASSES.includes(params.get('class')) ? params.get('class') : ''
  const subjects = SUBJECTS_BY_CLASS[classLevel] ?? []
  const subject = subjects.includes(params.get('subject')) ? params.get('subject') : ''
  const slot = SLOTS.includes(params.get('slot')) ? params.get('slot') : 'Any time'
  return { parentName: '', phone: '', classLevel, subject, slot, message: '', website: '' }
}

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-ink-deep">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-graphite/80">
          {hint}
        </p>
      )}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-bold text-[#b52f2b]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Book() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => initialForm(params))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const uid = useId()
  const id = (name) => `${uid}-${name}`

  const subjects = SUBJECTS_BY_CLASS[form.classLevel] ?? []
  const batches = form.classLevel && form.subject ? batchesFor(form.classLevel, form.subject) : []

  function update(name, value) {
    setForm((f) => {
      const next = { ...f, [name]: value }
      if (name === 'classLevel' && !(SUBJECTS_BY_CLASS[value] ?? []).includes(f.subject)) next.subject = ''
      return next
    })
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  function describedBy(name, hasHint) {
    return [hasHint && `${id(name)}-hint`, errors[name] && `${id(name)}-error`].filter(Boolean).join(' ') || undefined
  }

  async function onSubmit(e) {
    e.preventDefault()
    // Hidden field that people never see; bots that fill every field get a fake success.
    if (form.website) {
      setStatus('sent')
      return
    }
    const result = validateEnquiry(form)
    if (!result.ok) {
      setErrors(result.errors)
      const first = Object.keys(result.errors)[0]
      document.getElementById(id(first))?.focus()
      return
    }
    setStatus('sending')
    try {
      await addEnquiry(result.value)
      setStatus('sent')
      window.scrollTo(0, 0)
    } catch (err) {
      console.error(err)
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16" role="status">
        <h1 className="text-4xl">Request sent</h1>
        <p className="mt-4 text-lg">
          Thank you. We’ll call you within a day to fix the date of the demo class
          {form.subject ? ` for Class ${form.classLevel} ${form.subject}` : ''}.
        </p>
        {mode === 'demo' && (
          <p className="mt-4 rounded-md bg-[#eef2fa] p-3 text-sm">
            Demo mode: this request is saved only in your browser. Open the staff page to see it.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link to="/admin" className="btn btn-quiet">
            Open the staff page
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="text-4xl">Book a free demo class</h1>
      <p className="mt-3 text-lg">
        Send this form and we’ll call you within a day to fix a date. The demo class is free and there’s nothing to sign.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
        <Field id={id('parentName')} label="Your name" error={errors.parentName}>
          <input
            id={id('parentName')}
            className="field"
            autoComplete="name"
            maxLength={LIMITS.nameMax}
            value={form.parentName}
            onChange={(e) => update('parentName', e.target.value)}
            aria-invalid={!!errors.parentName}
            aria-describedby={describedBy('parentName')}
          />
        </Field>

        <Field id={id('phone')} label="Mobile number" hint="We’ll call this number. WhatsApp is fine too." error={errors.phone}>
          <input
            id={id('phone')}
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone', true)}
          />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={id('classLevel')} label="Child’s class" error={errors.classLevel}>
            <select
              id={id('classLevel')}
              className="field"
              value={form.classLevel}
              onChange={(e) => update('classLevel', e.target.value)}
              aria-invalid={!!errors.classLevel}
              aria-describedby={describedBy('classLevel')}
            >
              <option value="">Choose a class</option>
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  Class {c}
                </option>
              ))}
            </select>
          </Field>

          <Field id={id('subject')} label="Subject" error={errors.subject}>
            <select
              id={id('subject')}
              className="field"
              value={form.subject}
              disabled={!form.classLevel}
              onChange={(e) => update('subject', e.target.value)}
              aria-invalid={!!errors.subject}
              aria-describedby={describedBy('subject')}
            >
              <option value="">{form.classLevel ? 'Choose a subject' : 'Choose a class first'}</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          id={id('slot')}
          label="Preferred time"
          hint={
            batches.length
              ? `This batch runs on ${batches.map((b) => `${b.day}, ${b.slot}`).join(' and ')}.`
              : form.subject
                ? 'No batch for this subject yet. Tell us a time that suits you.'
                : undefined
          }
          error={errors.slot}
        >
          <select
            id={id('slot')}
            className="field"
            value={form.slot}
            onChange={(e) => update('slot', e.target.value)}
            aria-invalid={!!errors.slot}
            aria-describedby={describedBy('slot', !!form.subject)}
          >
            <option value="Any time">Any time</option>
            {SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        <Field id={id('message')} label="Anything we should know? (optional)" error={errors.message}>
          <textarea
            id={id('message')}
            className="field min-h-28"
            maxLength={LIMITS.messageMax}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
          />
        </Field>

        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update('website', e.target.value)} />
          </label>
        </div>

        {status === 'failed' && (
          <p role="alert" className="rounded-md border border-margin bg-[#fdf0ef] p-3">
            The request didn’t go through. Check your internet connection and send it again, or call us.
          </p>
        )}

        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send request'}
        </button>
      </form>
    </div>
  )
}
