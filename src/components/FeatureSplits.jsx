import { products } from '../data/products.js'

const blocks = [
  { product: products[0], align: 'left' },
  { product: products[1], align: 'right' },
  { product: products[2], align: 'left' },
]

export default function FeatureSplits() {
  return (
    <section className="container-x py-12 lg:py-16 space-y-10">
      {blocks.map(({ product, align }, i) => (
        <article
          key={i}
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${align === 'right' ? 'lg:[&>*:first-child]:order-2' : ''}`}
        >
          <div className="aspect-[5/3] bg-cream-2 dark:bg-night-2 rounded-sm overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className={`${align === 'right' ? 'lg:text-left' : 'lg:text-left'}`}>
            <p className="eyebrow mb-3">Featured</p>
            <h3 className="font-serif text-3xl text-primary leading-tight">
              {product.name}
            </h3>
            <div className="mt-2 flex items-baseline gap-2">
              {product.originalPrice > product.price && (
                <span className="text-ink-3 dark:text-moon-3 line-through text-sm">Rs. {product.originalPrice}</span>
              )}
              <span className="text-base font-medium text-ink dark:text-moon">Rs. {product.price}</span>
            </div>
            <p className="mt-3 text-sm text-ink-2 dark:text-moon-2 leading-relaxed max-w-md">
              {product.description}
            </p>
            <a href={`/products/${product.slug}`} className="link-arrow mt-4 inline-flex">
              Shop now &rsaquo;
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
