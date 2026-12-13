import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import About from './pages/About.jsx'
import Book from './pages/Book.jsx'
import NotFound from './pages/NotFound.jsx'

// Parents never see the admin page, so keep it out of the main bundle.
const Admin = lazy(() => import('./pages/Admin.jsx'))

const TITLES = {
  '/': 'BrightPath Tuition Centre, Jayanagar',
  '/courses': 'Courses and batches | BrightPath',
  '/about': 'About us | BrightPath',
  '/book': 'Book a free demo class | BrightPath',
  '/admin': 'Enquiries | BrightPath',
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `${TITLES[pathname] ?? 'Page not found | BrightPath'} (demo)`
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="about" element={<About />} />
        <Route path="book" element={<Book />} />
        <Route
          path="admin"
          element={
            <Suspense fallback={<p className="mx-auto max-w-5xl px-5 py-16">Loading…</p>}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
