import Reveal from './Reveal.jsx'
import { stats } from '../data/site.js'

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} as="div" className="stat-item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
