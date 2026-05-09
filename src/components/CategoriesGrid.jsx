import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'
import { StaggerReveal } from './Reveal.jsx'

export default function CategoriesGrid() {
  return (
    <section className="container-x py-16 lg:py-20">
      <div className="flex items-end justify-between mb-10">
        <div className="flex-1 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl text-primary">Shop by Categories</h2>
        </div>
        <Link to="/products" className="link-arrow shrink-0">View All <span aria-hidden>›</span></Link>
      </div>

      <StaggerReveal as="ul" step={70} className="grid grid-cols-3 md:grid-cols-6 gap-6 lg:gap-8">
        {categories.map((c) => (
          <li key={c.slug} className="text-center">
            <Link to={`/products?category=${c.slug}`} className="group inline-block">
              <div className="aspect-square w-full rounded-full overflow-hidden bg-cream-2 dark:bg-night-2 transition-transform duration-500 ease-soft group-hover:scale-[1.05] group-hover:rotate-[2deg]">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-soft"
                />
              </div>
              <p className="mt-3 text-sm text-ink-2 dark:text-moon-2 group-hover:text-primary transition-colors">{c.name}</p>
            </Link>
          </li>
        ))}
      </StaggerReveal>
    </section>
  )
}
