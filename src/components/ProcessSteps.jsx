import Reveal from './Reveal.jsx'
import { processSteps } from '../data/site.js'

export default function ProcessSteps() {
  return (
    <div className="process-steps">
      {processSteps.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.1} as="article" className="process-card">
          <span className="process-num">{step.num}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <ul className="process-tags">
            {step.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}
