import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'
import { StaggerReveal } from './Reveal.jsx'

export default function ProductsGrid({ limit }) {
  const list = limit ? products.slice(0, limit) : products
  return (
    <section className="container-x py-12 lg:py-16">
      <StaggerReveal as="ul" step={90} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </StaggerReveal>
    </section>
  )
}
