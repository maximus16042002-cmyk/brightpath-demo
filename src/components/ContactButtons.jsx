import { useState } from 'react'
import { DEMO, centre } from '../data/centre.js'

// On a real client's site, set DEMO to false and use their number:
// tel:+91XXXXXXXXXX and https://wa.me/91XXXXXXXXXX
export default function ContactButtons({ className = '' }) {
  const [note, setNote] = useState('')

  function demoOnly(e, what) {
    if (!DEMO) return
    e.preventDefault()
    setNote(`This is a demo, so ${what} is switched off. On a real site it opens straight away.`)
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        <a href="tel:+910000000000" className="btn btn-quiet" onClick={(e) => demoOnly(e, 'calling')}>
          Call {centre.phoneDisplay}
        </a>
        <a href="https://wa.me/910000000000" className="btn btn-quiet" onClick={(e) => demoOnly(e, 'WhatsApp')}>
          Message on WhatsApp
        </a>
      </div>
      <p aria-live="polite" className="mt-2 min-h-6 text-sm text-graphite/80">
        {note}
      </p>
    </div>
  )
}
