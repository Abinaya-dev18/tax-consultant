import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { packages, site } from '../data/site.js'

export default function Packages() {
  return (
    <>
      <PageHero
        eyebrow="MONTHLY BUSINESS SUPPORT"
        title="Monthly Business Support Packages"
        text="Structured accounting, compliance and financial support for businesses at different stages."
      />

      <section className="section">
        <div className="container">
          <div className="grid four">
            {packages.map((p, i) => (
              <Reveal key={p.badge} delay={i * 0.08} className={`price tier-${p.badge.toLowerCase().replace('+', '')}`} as="article">
                <span className="badge">{p.badge}</span>
                <h2>{p.price}</h2>
                <h3>{p.audience}</h3>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}> {f}</li>
                  ))}
                </ul>
                <Link className="btn primary" to="/contact">Enquire Now</Link>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp Now
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
