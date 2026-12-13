import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="text-4xl">This page doesn’t exist</h1>
      <p className="mt-3">The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Go to the home page
      </Link>
    </div>
  )
}
