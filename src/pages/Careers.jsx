import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="CAREERS / COURSE SUPPORT"
        title="Professional training opportunities"
        text="Explore course registration, training information and certificate support."
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2>Build professional skills</h2>
            <p>
              Our Careers section is focused on professional training opportunities,
              course enquiries, training information and certificate support.
            </p>
            <Link className="btn primary" to="/registration">Course Registration</Link>
          </Reveal>

          <div className="stack">
            {[
              { title: 'Professional Course Registration', text: 'Choose a course and submit your details online.' },
              { title: 'Course Enquiry', text: 'Contact the team for training information and guidance.' },
              { title: 'Certificate Support', text: 'Use the certificate interface to submit your registration details.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={0.1 + i * 0.08} as="article">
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
