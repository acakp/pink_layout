import './FeatureCard.css'

export default function FeatureCard({ id, title }) {
  return (
    <li className="feature-card">
      <span className="feature-card__id">{id}</span>
      <span className="feature-card__title">{title}</span>
    </li>
  )
}
