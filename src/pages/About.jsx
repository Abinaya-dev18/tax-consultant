import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import StatsStrip from '../components/StatsStrip.jsx'
import { site, coreValues, audiences, courses } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Your Finance. Our Expertise. Your Success."
        text="A Chennai-based consultancy offering tax, accounting, compliance and financial advisory services for individuals and businesses at every stage."
      />

      <StatsStrip />

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">WHO WE ARE</p>
            <h2>Finance made simple, from first filing to long-term planning</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              {site.fullName} brings tax, accounting, compliance and advisory work
              together under one roof. Instead of juggling separate accountants and
              filing agents, clients work with a single team that understands their
              numbers end to end.
            </p>
            <p>
              The result is fewer missed deadlines, cleaner records and decisions made
              on figures you can trust.
            </p>
            <blockquote className="callout">
              We handle the numbers so you can focus on what matters most.
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">PURPOSE</p>
            <h2>What drives us</h2>
          </Reveal>
          <div className="grid two mv">
            <Reveal as="article">
              <i><Icon name="target" /></i>
              <h3>Our Mission</h3>
              <p>
                To take the stress out of taxes, accounting and compliance by
                delivering accurate, on-time and practical support to every client.
              </p>
            </Reveal>
            <Reveal delay={0.1} as="article">
              <i><Icon name="eye" /></i>
              <h3>Our Vision</h3>
              <p>
                To be the finance partner that individuals and businesses trust first,
                known for clarity, integrity and long-term relationships.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="section">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">WHO WE SERVE</p>
            <h2>Support that fits where you are today</h2>
            <p>From a first tax return to a company-wide compliance calendar.</p>
          </Reveal>
          <div className="grid four audience">
            {audiences.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} as="article">
                <i><Icon name={item.icon} /></i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">CORE VALUES</p>
            <h2>The principles behind every engagement</h2>
          </Reveal>
          <div className="grid three values">
            {coreValues.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.08} as="article">
                <i><Icon name={item.icon} /></i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">BEYOND CONSULTING</p>
            <h2>We teach what we practise</h2>
            <p>
              Alongside client work, we run practical online and offline courses so
              students and working professionals can build job-ready tax and
              accounting skills.
            </p>
            <Link className="btn primary" to="/courses">Explore Courses</Link>
          </Reveal>
          <Reveal delay={0.12} as="ul" className="course-list">
            {courses.map((c) => (
              <li key={c.title}>
                <span>{c.title}</span>
                <b>{c.price}</b>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* OFFICES */}
      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">VISIT US</p>
            <h2>Our offices</h2>
          </Reveal>
          <div className="grid two">
            <Reveal as="article">
              <i><Icon name="building" /></i>
              <h3>Corporate Office</h3>
              <p>{site.corporateAddress.join(' ')}</p>
            </Reveal>
            <Reveal delay={0.08} as="article">
              <i><Icon name="pin" /></i>
              <h3>Branch Office</h3>
              <p>{site.addressInline}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-in">
          <Reveal>
            <h2>Ready to simplify your finances?</h2>
            <p>Talk to our team for a free initial consultation.</p>
          </Reveal>
          <Reveal delay={0.1} className="actions">
            <a className="btn gold" href={`tel:${site.phone}`}>Call Now</a>
            <a className="btn wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
            <Link className="btn ghost" to="/contact">Contact Us</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
