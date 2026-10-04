import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import StatsStrip from '../components/StatsStrip.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import Marquee from '../components/Marquee.jsx'
import Icon from '../components/Icon.jsx'
import { site, whyChooseUs, services } from '../data/site.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <AnimatedBackground variant="light" />
        <div className="container hero-grid">
          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              TAX • ACCOUNTING • COMPLIANCE • FINANCE
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Professional Tax &amp; Financial Solutions for <span>Business Growth</span>
            </motion.h1>
            <motion.h3
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              {site.tagline}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              We provide reliable tax, accounting, compliance and financial consulting
              solutions designed to help businesses manage their finances efficiently and
              grow with confidence.
            </motion.p>
            <motion.div
              className="actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
            >
              <a className="btn gold" href={`tel:${site.phone}`}>Call Now</a>
              <a className="btn wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
              <Link className="btn outline" to="/services">Explore Our Services</Link>
              <Link className="btn outline" to="/courses">View Courses</Link>
            </motion.div>
          </div>

          <div className="visual">
            <motion.div
              className="visualbox"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ y: -6 }}
            >
              <div className="chart-panel" aria-hidden="true">
                <svg viewBox="0 0 280 130" role="img">
                  <defs>
                    <linearGradient id="goldg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#F0CF85" />
                      <stop offset="1" stopColor="#B8801F" />
                    </linearGradient>
                  </defs>
                  <g fill="url(#goldg)">
                    <rect x="34" y="78" width="16" height="40" rx="3" />
                    <rect x="62" y="64" width="16" height="54" rx="3" />
                    <rect x="90" y="48" width="16" height="70" rx="3" />
                    <rect x="118" y="36" width="16" height="82" rx="3" />
                  </g>
                  <path d="M12 112 C70 120 150 100 214 52" fill="none" stroke="url(#goldg)" strokeWidth="4" strokeLinecap="round" />
                  <path d="M214 52 l-14 1 M214 52 l-3 14" stroke="#F0CF85" strokeWidth="4" strokeLinecap="round" />
                  <g fill="rgba(255,255,255,0.16)">
                    <rect x="170" y="86" width="16" height="32" rx="3" />
                    <rect x="198" y="74" width="16" height="44" rx="3" />
                    <rect x="226" y="60" width="16" height="58" rx="3" />
                  </g>
                </svg>
              </div>
              <h2>Financial Clarity</h2>
              <p>Accurate records, timely compliance and practical financial support.</p>
            </motion.div>

            <motion.div
              className="pill p1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.06 }}
            >
              GST<br /><small>Compliance</small>
            </motion.div>

            <motion.div
              className="pill p2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              whileHover={{ scale: 1.06 }}
            >
              ₹<br /><small>Business Finance</small>
            </motion.div>
          </div>
        </div>
        <StatsStrip />
      </section>

      <Marquee items={services.slice(0, 8).map((s) => s.title)} />

      <section className="section">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">WHY CHOOSE US</p>
            <h2>Reliable support for every stage of your business</h2>
          </Reveal>
          <div className="grid five">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} as="article">
                <i><Icon name={item.icon} /></i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">HOW WE WORK</p>
            <h2>From first consultation to long-term financial growth</h2>
            <p>A simple, four-step journey we follow with every client.</p>
          </Reveal>
          <ProcessSteps />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">OUR SERVICES</p>
            <h2>End-to-end tax, accounting &amp; compliance support</h2>
            <p>A snapshot of what we handle — explore the full list on our services page.</p>
          </Reveal>
          <div className="grid four">
            {services.slice(0, 4).map((s, i) => (
              <Reveal key={s.num} delay={i * 0.08} as="article">
                <i>{s.num}</i>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center" delay={0.2} as="div">
            <Link className="btn primary" to="/services">View All Services</Link>
          </Reveal>
        </div>
      </section>

      <section className="dark">
        <AnimatedBackground variant="dark" />
        <div className="container split">
          <Reveal>
            <p className="eyebrow">OUR OBJECTIVE</p>
            <h2>Simplify finances. Strengthen decisions.</h2>
          </Reveal>
          <Reveal delay={0.15} as="p">
            Our objective is to simplify taxes, accounting and financial management so
            clients can focus on their business and goals.
          </Reveal>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">PROFESSIONAL TRAINING</p>
            <h2>Build practical tax, accounting &amp; finance skills</h2>
            <p>Practical Training. Professional Skills. Career Growth.</p>
          </Reveal>
          <Reveal className="courseband" delay={0.1} as="div">
            <div className="courseband-icon"><Icon name="cap" size={26} /></div>
            <b>Online &amp; Offline Training</b>
            <strong>Practical skills, taught by practicing professionals</strong>
            <div className="courseband-chips">
              <span>Income Tax</span>
              <span>GST</span>
              <span>Tally</span>
              <span>Accounting</span>
              <span>Excel</span>
            </div>
            <div className="courseband-divider" />
            <div className="courseband-foot">
              <span>Batches forming now — limited seats per batch.</span>
              <Link className="btn gold" to="/registration">Register for a Course</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}