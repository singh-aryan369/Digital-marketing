import { articles } from '../data/products.js'
import { StaggerReveal } from './Reveal.jsx'

export default function ArticlesGrid({ limit = 6 }) {
  return (
    <section className="container-x py-16 lg:py-20">
      <StaggerReveal as="ul" step={90} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {articles.slice(0, limit).map((a) => (
          <li key={a.slug} className="text-center">
            <a href="#" className="group block">
              <div className="aspect-[4/5] bg-cream-2 dark:bg-night-2 rounded-sm overflow-hidden">
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-soft"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl text-ink dark:text-moon leading-tight max-w-[20ch] mx-auto group-hover:text-primary transition-colors">{a.title}</h3>
              <span className="link-arrow mt-2 inline-block">Read More &gt;</span>
            </a>
          </li>
        ))}
      </StaggerReveal>
    </section>
  )
}
