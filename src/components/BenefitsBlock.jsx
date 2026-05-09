import { StaggerReveal } from './Reveal.jsx'

const items = [
  { title: 'Dermatologist-formulated', body: 'Every formula is reviewed and approved by board-certified dermatologists before launch.' },
  { title: 'Clinically tested', body: '8-week independent clinical studies measure real-world results, not just lab promises.' },
  { title: 'Clean & cruelty-free', body: 'Free from parabens, sulfates, and phthalates. Never tested on animals.' },
  { title: 'For every skin type', body: 'Routines and recommendations tailored for combination, dry, oily, and sensitive skin.' },
]

export default function BenefitsBlock() {
  return (
    <section className="container-x py-16 lg:py-20">
      <h2 className="font-serif text-3xl sm:text-4xl text-primary text-center">Why Skinvia</h2>
      <StaggerReveal as="ul" step={100} className="mt-10 grid sm:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl mx-auto">
        {items.map((it) => (
          <li key={it.title} className="flex gap-4">
            <span className="mt-1 w-3 h-3 rounded-full bg-primary shrink-0" aria-hidden />
            <div>
              <h3 className="font-sans text-base font-medium text-ink dark:text-moon">{it.title}</h3>
              <p className="text-sm text-ink-2 dark:text-moon-2 mt-1 leading-relaxed">{it.body}</p>
            </div>
          </li>
        ))}
      </StaggerReveal>

      <article className="mt-14 grid lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-[5/4] bg-cream-2 dark:bg-night-2 rounded-sm overflow-hidden">
          <img
            src="/images/benefits-towel.jpg"
            alt="Model standing against a soft pink wall, hands in her hair"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-serif text-4xl text-primary leading-tight">A ritual you'll<br />actually keep</h3>
          <p className="mt-4 text-sm text-ink-2 dark:text-moon-2 leading-relaxed max-w-md">
            Three steps. Five minutes. Skin that feels considered. Our routines were
            built around the reality of busy mornings and longer evenings — minimum
            effort, visible results.
          </p>
        </div>
      </article>
    </section>
  )
}
