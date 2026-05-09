import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <footer className="bg-cream-2 dark:bg-night-2 border-t border-line dark:border-line-dark mt-16" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <div className="container-x py-14 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-lg text-ink dark:text-moon font-medium font-sans mb-4">Information</h3>
          <ul className="space-y-2 text-sm text-ink-2 dark:text-moon-2">
            <li><a href="#" className="hover:text-primary">About Us</a></li>
            <li><a href="#" className="hover:text-primary">Terms &amp; condition</a></li>
            <li><a href="#" className="hover:text-primary">Track Your Order</a></li>
          </ul>
          <p className="mt-5 text-sm text-ink-2 dark:text-moon-2">
            <span className="font-medium text-ink dark:text-moon">Contact Us</span><br />
            <a href="tel:+923213333333" className="hover:text-primary">+92 321 3333 333</a>
          </p>
        </div>
        <div>
          <h3 className="text-lg text-ink dark:text-moon font-medium font-sans mb-4">Stay Connected</h3>
          <p className="text-sm text-ink-2 dark:text-moon-2 uppercase tracking-eyebrow mb-3">Like us on Facebook</p>
          <div className="flex items-center gap-3 mb-6">
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 9H16V6h-2.5C11 6 10 7.3 10 9.5V11H8v3h2v8h3v-8h2.4l.6-3H13V9.6c0-.4.2-.6.5-.6Z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
            </a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2c-.2-1.1-1-1.9-2.1-2.1C17.6 4.8 12 4.8 12 4.8s-5.6 0-7.5.3c-1.1.2-1.9 1-2.1 2.1C2.1 9.1 2.1 12 2.1 12s0 2.9.3 4.8c.2 1.1 1 1.9 2.1 2.1 1.9.3 7.5.3 7.5.3s5.6 0 7.5-.3c1.1-.2 1.9-1 2.1-2.1.3-1.9.3-4.8.3-4.8s0-2.9-.3-4.8ZM10 15.5v-7l6 3.5-6 3.5Z"/></svg>
            </a>
          </div>
          <p className="text-sm text-ink-2 dark:text-moon-2 uppercase tracking-eyebrow mb-3">Sign up for our newsletter</p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true) }}
            className="flex items-stretch border border-line dark:border-line-dark bg-cream dark:bg-night-3 rounded overflow-hidden max-w-md"
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 text-sm outline-none bg-transparent text-ink dark:text-moon placeholder:text-ink-3 dark:text-moon-3 dark:placeholder:text-moon-3"
            />
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white px-5 text-sm font-medium transition-colors">
              Submit
            </button>
          </form>
          {submitted && (
            <p role="status" className="text-xs text-ink-3 dark:text-moon-3 mt-2">
              Thanks — you're on the list. Watch for our next launch.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-line dark:border-line-dark">
        <div className="container-x py-5 text-xs text-ink-3 dark:text-moon-3 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} Skinvia. All rights reserved.</p>
          <p>Care for your skin, care for your beauty.</p>
        </div>
      </div>
    </footer>
  )
}
