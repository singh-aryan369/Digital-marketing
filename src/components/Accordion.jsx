import { useState } from 'react'

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <ul className="divide-y divide-line border-y border-line dark:border-line-dark">
      {items.map((item, i) => {
        const isOpen = open === i
        const id = `acc-${i}`
        return (
          <li key={item.title}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-trigger`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between py-4 text-left text-ink dark:text-moon hover:text-primary transition-colors"
              >
                <span className="text-sm font-medium">{item.title}:</span>
                <span className={`text-lg transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden>⌄</span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={`${id}-panel`}
                role="region"
                aria-labelledby={`${id}-trigger`}
                className="pb-5 text-sm text-ink-2 dark:text-moon-2 leading-relaxed"
              >
                {item.body}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
