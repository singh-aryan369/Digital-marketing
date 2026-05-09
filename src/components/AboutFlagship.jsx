export default function AboutFlagship() {
  return (
    <section className="bg-cream dark:bg-night">
      <div className="container-x grid lg:grid-cols-2 gap-10 items-center py-16 lg:py-24">
        <div>
          <p className="eyebrow mb-4">About Us</p>
          <h2 className="font-serif text-5xl lg:text-6xl text-primary leading-[1.05]">
            Discover a<br />Skinvia Flagship
          </h2>
          <p className="mt-5 text-sm text-ink-3 dark:text-moon-3 uppercase tracking-eyebrow">
            Find your ideal combination of in-office<br />treatments &amp; skincare regimens.
          </p>
          <a href="#" className="link-arrow mt-6 inline-flex">Read more &gt;&gt;</a>
        </div>
        <div className="aspect-[4/5] bg-cream-2 dark:bg-night-2 rounded-sm overflow-hidden">
          <img
            src="/images/about-flagship.jpg"
            alt="Editorial shot of a model demonstrating a skincare routine"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
