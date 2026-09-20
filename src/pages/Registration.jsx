import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { courseOptions } from '../data/site.js'

export default function Registration() {
  const [regStatus, setRegStatus] = useState('')
  const [regValues, setRegValues] = useState({
    name: '', mobile: '', email: '', course: '', qualification: '', city: '', remarks: '',
  })

  const [certStatus, setCertStatus] = useState('')
  const [certValues, setCertValues] = useState({ reg: '', mobile: '' })

  function handleRegChange(e) {
    const { name, value } = e.target
    setRegValues((v) => ({ ...v, [name]: value }))
  }

  function handleRegSubmit(e) {
    e.preventDefault()
    setRegStatus('Thank you for registering. Our team will contact you shortly regarding course enrollment.')
    setRegValues({ name: '', mobile: '', email: '', course: '', qualification: '', city: '', remarks: '' })
  }

  function handleCertChange(e) {
    const { name, value } = e.target
    setCertValues((v) => ({ ...v, [name]: value }))
  }

  function handleCertSubmit(e) {
    e.preventDefault()
    setCertStatus('Certificate integration is not connected in this build. No certificate has been generated or downloaded.')
  }

  return (
    <>
      <PageHero
        eyebrow="TRAINING"
        title="Online Offline Training Course Registration"
        text="Join Our Professional Tax, Accounting & Finance Training Programs and Build a Successful Career. Industry-focused practical training with expert guidance and certificate support."
      />

      <section className="section">
        <div className="container formgrid">
          <Reveal className="formcard" as="div">
            <p className="eyebrow">COURSE REGISTRATION</p>
            <h2>Register Now</h2>
            <form onSubmit={handleRegSubmit}>
              <label>
                Student Name
                <input required name="name" value={regValues.name} onChange={handleRegChange} />
              </label>
              <label>
                Mobile Number
                <input required name="mobile" inputMode="tel" value={regValues.mobile} onChange={handleRegChange} />
              </label>
              <label>
                Email Address
                <input required type="email" name="email" value={regValues.email} onChange={handleRegChange} />
              </label>
              <label>
                Course Selection
                <select required name="course" value={regValues.course} onChange={handleRegChange}>
                  <option value="">Select a course</option>
                  {courseOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Qualification
                <input name="qualification" value={regValues.qualification} onChange={handleRegChange} />
              </label>
              <label>
                City
                <input name="city" value={regValues.city} onChange={handleRegChange} />
              </label>
              <label>
                Upload Photo – Optional
                <input type="file" accept="image/*" />
              </label>
              <label>
                Additional Remarks
                <textarea name="remarks" rows="4" value={regValues.remarks} onChange={handleRegChange} />
              </label>
              <motion.button
                className="btn primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Register Now
              </motion.button>
              <div className="status">{regStatus}</div>
            </form>
          </Reveal>

          <Reveal className="formcard" delay={0.12} as="div">
            <p className="eyebrow">CERTIFICATE DOWNLOAD</p>
            <h2>Certificate Download</h2>
            <p>
              Students who have successfully completed their course can download their
              certificate by entering their details below.
            </p>
            <form onSubmit={handleCertSubmit}>
              <label>
                Registration Number
                <input required name="reg" value={certValues.reg} onChange={handleCertChange} />
              </label>
              <label>
                Mobile Number
                <input required name="mobile" value={certValues.mobile} onChange={handleCertChange} />
              </label>
              <motion.button
                className="btn gold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Download Certificate
              </motion.button>
              <div className="status">{certStatus}</div>
            </form>
            <p className="small">
              Certificate database/file integration is not available in this build, so
              this interface does not claim that a certificate was generated or downloaded.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
