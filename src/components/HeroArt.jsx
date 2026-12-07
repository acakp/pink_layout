import './HeroArt.css'

export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__panel">
        <span className="hero-art__circle hero-art__circle--peach" />
        <span className="hero-art__circle hero-art__circle--white" />
      </div>
    </div>
  )
}
