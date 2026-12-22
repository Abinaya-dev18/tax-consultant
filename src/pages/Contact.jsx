import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { site } from '../data/site.js'
import { post } from '../api.js'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [values, setValues] = useState({ name: '', mobile: '', email: '', subject: '', message: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('Sending…')
    try {
      await post('/contact', values)
      setStatus('Thank you for your enquiry. Our team will contact you shortly.')
      setValues({ name: '', mobile: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus(err.message)
    }
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.addressInline)}&output=embed`
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.addressInline)}`

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Let's discuss your tax, finance or training needs"
        text="Reach DHARSHINI TAX FINANCIAL CONSULTANCY PVT LTD by phone, WhatsApp, email or the contact form."
      />

      <section className="section">
        <div className="container contactgrid">
          <Reveal>
            <h2>{site.fullName}</h2>
            <p><b>Phone</b><br /><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p>
            <p><b>WhatsApp</b><br /><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a></p>
            <p><b>Email</b><br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>
              <b>Address</b><br />
              {site.address.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < site.address.length - 1 && <br />}
                </span>
              ))}
            </p>
            <div className="actions">
              <a className="btn gold" href={`tel:${site.phone}`}>Call Now</a>
              <a className="btn wa" href={`https://wa.me/${site.whatsapp}`}><Icon name="whatsapp" size={18} /> WhatsApp</a>
              <a className="btn outline" href={`mailto:${site.email}`}>Email</a>
            </div>
          </Reveal>

          <Reveal className="formcard" delay={0.12} as="div">
            <p className="eyebrow">CONTACT FORM</p>
            <h2>Send an enquiry</h2>
            <form onSubmit={handleSubmit}>
              <label>
                Name
                <input required name="name" value={values.name} onChange={handleChange} />
              </label>
              <label>
                Mobile
                <input required name="mobile" value={values.mobile} onChange={handleChange} />
              </label>
              <label>
                Email
                <input required type="email" name="email" value={values.email} onChange={handleChange} />
              </label>
              <label>
                Subject
                <input required name="subject" value={values.subject} onChange={handleChange} />
              </label>
              <label>
                Message
                <textarea required rows="6" name="message" value={values.message} onChange={handleChange} />
              </label>
              <motion.button
                className="btn primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Submit
              </motion.button>
              <div className="status">{status}</div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="map">
        <div className="container">
          <Reveal className="heading" as="div">
            <p className="eyebrow">LOCATION</p>
            <h2>Our Chennai office</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <iframe title="Google Maps — Dharshini Tax office" src={mapSrc} loading="lazy" />
          </Reveal>
          <div className="center">
            <a className="btn primary" target="_blank" rel="noopener noreferrer" href={directionsHref}>
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
