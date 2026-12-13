import { Link } from 'react-router'
import { COURSES, SUBJECTS_BY_CLASS, batchesFor, centre } from '../data/centre.js'

export default function Courses() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-4xl">Courses and batches</h1>
      <p className="mt-3 max-w-[60ch] text-lg">
        Every batch has at most {centre.batchSize} students. Fees depend on the class and number of subjects; we tell you
        the exact amount on the phone.
      </p>

      {COURSES.map((course) => (
        <section key={course.title} className="mt-12" aria-labelledby={`course-${course.classes[0]}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-ink pb-2">
            <h2 id={`course-${course.classes[0]}`} className="text-3xl">
              {course.title}
            </h2>
            <p className="text-graphite/80">{course.boards}</p>
          </div>

          <ul className="mt-4 list-disc space-y-1 pl-5">
            {course.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          {course.classes.map((classLevel) => (
            <div key={classLevel} className="mt-8">
              <h3 className="text-xl">Class {classLevel}</h3>
              <table className="mt-3 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule text-sm text-graphite/80">
                    <th scope="col" className="py-2 pr-4 font-normal">
                      Subject
                    </th>
                    <th scope="col" className="py-2 pr-4 font-normal">
                      When
                    </th>
                    <th scope="col" className="py-2 font-normal">
                      <span className="sr-only">Book</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SUBJECTS_BY_CLASS[classLevel].map((subject) => {
                    const batches = batchesFor(classLevel, subject)
                    const first = batches[0]
                    return (
                      <tr key={subject} className="border-b border-rule">
                        <th scope="row" className="py-3 pr-4 font-bold text-ink-deep">
                          {subject}
                        </th>
                        <td className="py-3 pr-4">
                          {batches.length
                            ? batches.map((b) => `${b.day}, ${b.slot}`).join('; ')
                            : 'New batch on request'}
                        </td>
                        <td className="py-3 text-right">
                          <Link
                            to={`/book?class=${classLevel}&subject=${encodeURIComponent(subject)}${first ? `&slot=${encodeURIComponent(first.slot)}` : ''}`}
                            className="whitespace-nowrap text-ink underline underline-offset-2"
                            aria-label={`Book a demo class for Class ${classLevel} ${subject}`}
                          >
                            Book a demo
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
