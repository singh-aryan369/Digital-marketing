import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <p className="eyebrow mb-2">404</p>
      <h1 className="font-serif text-5xl text-primary">Page not found</h1>
      <p className="mt-3 text-ink-2 dark:text-moon-2">The page you're looking for has moved or doesn't exist.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to home</Link>
    </section>
  )
}
