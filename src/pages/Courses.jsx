import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { courses } from '../data/site.js'

export default function Courses() {
  return (
    <>
      <PageHero
        eyebrow="PROFESSIONAL TRAINING"
        title="Professional Tax, Accounting & Finance Courses"
        text="Practical Training. Professional Skills. Career Growth."
      />

      <section className="section">
        <div className="container">
          <motion.div
            className="notice"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="notice-dot" />
            Online &amp; Offline Training Available
          </motion.div>
          <div className="grid three">
            {courses.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07} as="article">
                <span className="badge">COURSE</span>
                <h2>{c.title}</h2>
                <strong>{c.price}</strong>
                <p>{c.text}</p>
                <Link className="btn primary" to="/registration">Enquire / Register</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
