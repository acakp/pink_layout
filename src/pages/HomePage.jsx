import FeatureCard from '../components/FeatureCard.jsx'
import Hero from '../components/Hero.jsx'
import HeroArt from '../components/HeroArt.jsx'
import { FEATURES } from '../data/features.js'
import './HomePage.css'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Hero />
        <HeroArt />
      </section>
      <ul className="features">
        {FEATURES.map(({ id, title }) => (
          <FeatureCard key={id} id={id} title={title} />
        ))}
      </ul>
    </>
  )
}
