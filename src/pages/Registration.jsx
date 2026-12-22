import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { courseOptions } from '../data/site.js'
import { postForm, downloadFile } from '../api.js'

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

  async function handleRegSubmit(e) {
    e.preventDefault()
    const form = e.target
    setRegStatus('Submitting…')
    try {
      const { regNo } = await postForm('/registrations', new FormData(form))
      setRegStatus(`Thank you for registering. Your registration number is ${regNo}. Our team will contact you shortly regarding course enrollment.`)
      setRegValues({ name: '', mobile: '', email: '', course: '', qualification: '', city: '', remarks: '' })
      form.reset()
    } catch (err) {
      setRegStatus(err.message)
    }
  }

  function handleCertChange(e) {
    const { name, value } = e.target
    setCertValues((v) => ({ ...v, [name]: value }))
  }

  async function handleCertSubmit(e) {
    e.preventDefault()
    setCertStatus('Checking…')
    try {
      await downloadFile('/certificates/download', certValues, 'certificate.pdf')
      setCertStatus('Your certificate has been downloaded.')
    } catch (err) {
      setCertStatus(err.message)
    }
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
                <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" />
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
              Use the registration number and mobile number from your course registration.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
