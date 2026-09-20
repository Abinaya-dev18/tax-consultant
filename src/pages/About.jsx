import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { coreValues } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Professional financial support built around your goals"
        text="DHARSHINI TAX FINANCIAL CONSULTANCY PVT LTD provides professional tax, accounting, compliance and financial consultancy services for individuals, startups, small businesses, growing businesses and established companies."
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Accurate, timely and client-focused</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              We focus on simplifying taxes, accounting and financial management so
              clients can focus on their business and goals.
            </p>
            <p>
              Our professional service approach is built around accuracy, timely
              service, confidentiality and practical client support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">CORE VALUES</p>
            <h2>What guides our work</h2>
          </Reveal>
          <div className="grid three">
            {coreValues.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07} as="article">
                <i>✓</i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
