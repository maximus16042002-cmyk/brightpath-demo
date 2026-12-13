import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { centre } from '../data/centre.js'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/about', label: 'About' },
]

function navClass({ isActive }) {
  return `px-1 py-2 border-b-2 ${isActive ? 'border-ink text-ink-deep font-bold' : 'border-transparent text-graphite hover:text-ink'}`
}

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:p-2">
        Skip to content
      </a>

      <p className="bg-ink-deep px-5 py-1.5 text-center text-sm text-white">
        Demo website. BrightPath is not a real tuition centre.
      </p>

      <header className="border-b border-rule bg-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-xl text-ink-deep sm:text-2xl">BrightPath</span>
            <span className="text-sm text-graphite/75">Tuition Centre, {centre.area}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={navClass}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/book" className="btn btn-primary">
              Book a free demo class
            </Link>
          </nav>

          <button
            type="button"
            className="btn btn-quiet px-3 py-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-rule px-5 pb-4 md:hidden">
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.end} className={navClass} onClick={() => setOpen(false)}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/book" className="btn btn-primary mt-3 w-full" onClick={() => setOpen(false)}>
              Book a free demo class
            </Link>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-rule bg-white">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg text-ink-deep">{centre.name}</p>
            <p className="mt-2 text-sm">{centre.address}</p>
          </div>
          <div className="text-sm">
            <p className="font-bold">Class timings</p>
            <p>{centre.hours}</p>
            <p className="mt-2">{centre.officeHours}</p>
          </div>
          <div className="text-sm">
            <p className="font-bold">About this site</p>
            <p>
              A portfolio demo built by Nitish Amritraj with React, Tailwind and Firebase. The centre, teachers, address
              and phone number are made up.
            </p>
            <Link to="/admin" className="mt-2 inline-block text-ink underline">
              Staff login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
