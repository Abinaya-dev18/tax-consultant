import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { services, site } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="Tax, accounting, compliance & financial consultancy"
        text="Professional support designed around the needs of individuals and businesses."
      />

      <section className="section">
        <div className="container">
          <div className="grid two">
            {services.map((s, i) => (
              <Reveal key={s.num} delay={(i % 4) * 0.06} as="article">
                {/* <i>{s.num}</i> */}
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <div className="btnrow">
                  <Link className="btn primary" to="/contact">Enquire Now</Link>
                  <a
                    className="btn outline"
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={18} /> WhatsApp
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}