import { Link } from 'react-router'
import { DAYS, SLOTS, TIMETABLE } from '../data/centre.js'

const JS_DAY_TO_NAME = ['Sunday', ...DAYS]

export default function Timetable() {
  const today = JS_DAY_TO_NAME[new Date().getDay()]

  return (
    <figure className="rounded-lg border border-rule bg-white shadow-[0_1px_0_#d5deec,0_12px_32px_-18px_rgba(19,38,92,0.45)]">
      <figcaption className="border-b border-rule px-4 py-3">
        <span className="font-display text-lg text-ink-deep">This week’s timetable</span>
        <span className="block text-sm text-graphite/80">Tap a batch to book a free demo class in it.</span>
      </figcaption>

      <table className="w-full table-fixed border-collapse text-left text-sm">
        <thead>
          <tr className="text-graphite/80">
            <th scope="col" className="w-11 px-1.5 py-2 font-normal sm:w-28 sm:px-4">
              <span className="sr-only">Day</span>
            </th>
            {SLOTS.map((s) => (
              <th key={s} scope="col" className="px-1.5 py-2 text-[0.8rem] font-normal sm:px-3 sm:text-sm">
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DAYS.map((day) => {
            const isToday = day === today
            return (
              <tr key={day} className="border-t border-rule">
                <th scope="row" className="px-1.5 py-1.5 align-middle font-bold text-ink-deep sm:px-4">
                  <span className={isToday ? 'bg-marker px-1 -mx-1' : ''}>
                    <span className="sm:hidden">{day.slice(0, 3)}</span>
                    <span className="hidden sm:inline">{day}</span>
                  </span>
                  {isToday && <span className="block text-xs font-normal text-graphite/80">today</span>}
                </th>
                {TIMETABLE[day].map((cell, i) => (
                  <td key={i} className="p-0.5 align-top sm:p-1">
                    {cell.test ? (
                      <span className="block h-full rounded px-1 py-1.5 text-[0.8rem] italic text-graphite/70 sm:px-2 sm:text-sm">
                        {cell.label}
                      </span>
                    ) : (
                      <Link
                        to={`/book?class=${cell.classLevel}&subject=${encodeURIComponent(cell.subject)}&slot=${encodeURIComponent(SLOTS[i])}`}
                        className="block rounded px-1 py-1.5 hover:bg-[#eef2fa] sm:px-2"
                        aria-label={`Book a demo: Class ${cell.classLevel} ${cell.subject}, ${day} ${SLOTS[i]}`}
                      >
                        <span className="block text-xs text-graphite/80">Class {cell.classLevel}</span>
                        <span className="block text-[0.8rem] font-bold text-ink sm:text-sm">{cell.subject}</span>
                      </Link>
                    )}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </figure>
  )
}
