import Hero from '../components/Hero.jsx'
import SkinConcerns from '../components/SkinConcerns.jsx'
import CategoriesGrid from '../components/CategoriesGrid.jsx'
import ProductsGrid from '../components/ProductsGrid.jsx'
import AboutFlagship from '../components/AboutFlagship.jsx'
import ArticlesGrid from '../components/ArticlesGrid.jsx'
import FeatureSplits from '../components/FeatureSplits.jsx'
import BenefitsBlock from '../components/BenefitsBlock.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal><SkinConcerns /></Reveal>
      <Reveal><CategoriesGrid /></Reveal>
      <Reveal><ProductsGrid limit={6} /></Reveal>
      <Reveal><AboutFlagship /></Reveal>
      <Reveal><ArticlesGrid limit={6} /></Reveal>
      <Reveal><FeatureSplits /></Reveal>
      <Reveal><BenefitsBlock /></Reveal>
    </>
  )
}
