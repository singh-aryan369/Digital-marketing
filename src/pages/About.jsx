import AboutFlagship from '../components/AboutFlagship.jsx'
import BenefitsBlock from '../components/BenefitsBlock.jsx'
import Reveal from '../components/Reveal.jsx'

export default function About() {
  return (
    <>
      <section className="container-x py-16 lg:py-24 text-center max-w-3xl mx-auto">
        <p className="eyebrow mb-3">About Skinvia</p>
        <h1 className="font-serif text-5xl lg:text-6xl text-primary leading-[1.05]">
          Skincare that listens<br />to your skin
        </h1>
        <p className="mt-6 text-ink-2 dark:text-moon-2 leading-relaxed">
          Founded in Lahore in 2018, Skinvia was born out of a clinic — not a marketing brief.
          Our dermatologists wanted patients to leave with a routine they would actually keep
          using, formulated with the same actives we trust in-clinic. Today every product is
          reviewed by a board-certified team before launch and tested on real skin in real
          conditions.
        </p>
      </section>
      <Reveal><AboutFlagship /></Reveal>
      <Reveal><BenefitsBlock /></Reveal>
    </>
  )
}
