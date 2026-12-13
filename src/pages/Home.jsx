import { Link } from 'react-router'
import Timetable from '../components/Timetable.jsx'
import ContactButtons from '../components/ContactButtons.jsx'
import { centre } from '../data/centre.js'

const STEPS = [
  { title: 'Pick a batch and send the form', body: 'Choose your child’s class, subject and a time that suits you. It takes a minute.' },
  { title: 'We call you within a day', body: 'We confirm the date, answer your questions and tell you the fee for your subjects.' },
  { title: 'Your child attends one full class', body: 'Sit in if you like. Decide after the class; there is nothing to pay for the demo.' },
]

const FAQ = [
  {
    q: 'How much are the fees?',
    a: 'It depends on the class and how many subjects you take. We tell you the exact amount on the phone before the demo class. There is no registration fee.',
  },
  {
    q: 'Which boards do you teach?',
    a: 'CBSE and Karnataka State Board for Class 8 to 10, and PU and CBSE for Class 11 and 12.',
  },
  {
    q: 'What if my child misses a class?',
    a: 'They can attend the same topic in another batch that week, or stay back for the Saturday doubt hour.',
  },
  {
    q: 'How will I know how my child is doing?',
    a: 'Saturday test marks are sent to parents on WhatsApp every week, and we meet parents once a term.',
  },
]

export default function Home() {
  return (
    <>
      <section className="notebook border-b border-rule">
        <div className="mx-auto grid max-w-5xl items-start gap-10 py-10 pl-7 pr-4 sm:pr-5 md:grid-cols-[1fr_1.15fr] md:py-16 md:pl-24">
          <div className="pt-2">
            <h1 className="text-[2.1rem] sm:text-5xl">
              Tuition for Class 8 to 12 in {centre.area}, in batches of {centre.batchSize}.
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg">
              CBSE, State Board and PU. Pick a batch from this week’s timetable and send your child for one free class
              before you decide.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/book" className="btn btn-primary">
                Book a free demo class
              </Link>
              <Link to="/courses" className="btn btn-quiet">
                See courses
              </Link>
            </div>
          </div>
          <Timetable />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14" aria-labelledby="how">
        <h2 id="how" className="text-3xl">
          How the free demo class works
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-4">
              <span className="font-display text-4xl text-ink" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-2 font-body text-lg font-bold text-ink-deep">{s.title}</h3>
              <p className="mt-1">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-rule bg-white" aria-labelledby="faq">
        <div className="mx-auto max-w-3xl px-5 py-14">
          <h2 id="faq" className="text-3xl">
            What parents ask us
          </h2>
          <div className="mt-6 divide-y divide-rule border-y border-rule">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink-deep">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none text-ink transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-[65ch]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14" aria-labelledby="visit">
        <h2 id="visit" className="text-3xl">
          Visit or call us
        </h2>
        <p className="mt-3 max-w-[60ch]">{centre.address}</p>
        <p className="mt-1">{centre.officeHours}</p>
        <ContactButtons className="mt-5" />
      </section>
    </>
  )
}
