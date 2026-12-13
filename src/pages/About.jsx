import ContactButtons from '../components/ContactButtons.jsx'
import { TEACHERS, centre } from '../data/centre.js'

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-4xl">About us</h1>
      <div className="mt-4 max-w-[62ch] space-y-3 text-lg">
        <p>
          BrightPath started in 2016 with one Maths batch in a room above a stationery shop. Today we teach Class 8 to 12
          in small batches, close to Jayanagar 4th Block bus stand.
        </p>
        <p>
          We keep batches small so every student gets asked a question in every class, and we tell parents honestly how
          their child is doing.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="teachers">
        <h2 id="teachers" className="text-3xl">
          Our teachers
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {TEACHERS.map((t) => (
            <li key={t.name} className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-display text-lg text-white"
              >
                {t.initials}
              </span>
              <div>
                <p className="font-bold text-ink-deep">{t.name}</p>
                <p>{t.subjects}</p>
                <p className="text-sm text-graphite/80">{t.years} years of teaching</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid gap-8 md:grid-cols-2" aria-labelledby="find">
        <div>
          <h2 id="find" className="text-3xl">
            How to find us
          </h2>
          <p className="mt-3">{centre.address}</p>
          <p className="mt-1">{centre.hours}</p>
          <ContactButtons className="mt-5" />
        </div>
        <iframe
          title={`Map of ${centre.mapQuery}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(centre.mapQuery)}&output=embed`}
          className="h-72 w-full rounded-lg border border-rule"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  )
}
