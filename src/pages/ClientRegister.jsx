import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AuthLayout from '../components/AuthLayout.jsx'
import PasswordField from '../components/PasswordField.jsx'
import { post } from '../api.js'
import { entityTypes, clientServiceOptions, clientPortalServices, clientBenefits } from '../data/site.js'

const empty = {
  name: '', entity: '', pan: '', gstin: '', trade: '', nature: '',
  address: '', city: '', state: 'Tamil Nadu', pin: '',
  mobile: '', mobile2: '', email: '', website: '',
  source: '', password: '', confirm: '', agree: false,
}

export default function ClientRegister() {
  const [values, setValues] = useState(empty)
  const [services, setServices] = useState([])
  const [status, setStatus] = useState({ text: '', error: false })

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  function toggleService(s) {
    setServices((list) => (list.includes(s) ? list.filter((x) => x !== s) : [...list, s]))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (values.password !== values.confirm) {
      setStatus({ text: 'Passwords do not match.', error: true })
      return
    }
    setStatus({ text: 'Creating your account…', error: false })
    try {
      const { confirm, ...rest } = values
      await post('/auth/client/register', { ...rest, services })
      setStatus({ text: 'Registration successful. You can now log in with your email or mobile number.', error: false })
      setValues(empty)
      setServices([])
    } catch (err) {
      setStatus({ text: err.message, error: true })
    }
  }

  return (
    <AuthLayout
      eyebrow="CLIENT REGISTRATION"
      title="Register as a"
      highlight="Client"
      tagline="Create your account to access our services"
      items={clientBenefits.concat(clientPortalServices.slice(0, 4))}
    >
      <div className="formcard authcard">
        <h2>New Client Registration</h2>
        <p className="authsub">Tell us about you or your business to set up your account.</p>

        <form onSubmit={handleSubmit}>
          <h3 className="authsec">1. Personal / Business Details</h3>
          <label>
            Name / Business Name
            <input required name="name" value={values.name} onChange={handleChange} />
          </label>
          <div className="authcols">
            <label>
              Type of Entity
              <select required name="entity" value={values.entity} onChange={handleChange}>
                <option value="">Select type</option>
                {entityTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label>
              PAN No.
              <input required name="pan" value={values.pan} onChange={handleChange}
                maxLength={10} pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" title="Format: ABCDE1234F"
                style={{ textTransform: 'uppercase' }} />
            </label>
            <label>
              GSTIN (if registered)
              <input name="gstin" value={values.gstin} onChange={handleChange} maxLength={15} style={{ textTransform: 'uppercase' }} />
            </label>
            <label>
              Trade Name / Brand Name
              <input name="trade" value={values.trade} onChange={handleChange} />
            </label>
          </div>
          <label>
            Nature of Business
            <input name="nature" value={values.nature} onChange={handleChange} />
          </label>

          <h3 className="authsec">2. Contact Details</h3>
          <label>
            Address
            <textarea name="address" rows="2" value={values.address} onChange={handleChange} />
          </label>
          <div className="authcols">
            <label>
              City
              <input name="city" value={values.city} onChange={handleChange} />
            </label>
            <label>
              State
              <input name="state" value={values.state} onChange={handleChange} />
            </label>
            <label>
              PIN Code
              <input name="pin" inputMode="numeric" maxLength={6} value={values.pin} onChange={handleChange} />
            </label>
            <label>
              Mobile No. 1
              <input required name="mobile" inputMode="tel" value={values.mobile} onChange={handleChange} autoComplete="tel" />
            </label>
            <label>
              Mobile No. 2
              <input name="mobile2" inputMode="tel" value={values.mobile2} onChange={handleChange} />
            </label>
            <label>
              Email ID
              <input required type="email" name="email" value={values.email} onChange={handleChange} autoComplete="email" />
            </label>
          </div>
          <label>
            Website (if any)
            <input name="website" value={values.website} onChange={handleChange} />
          </label>

          <h3 className="authsec">3. Services Required</h3>
          <div className="authchecks">
            {clientServiceOptions.map((s) => (
              <label key={s} className="check">
                <input type="checkbox" checked={services.includes(s)} onChange={() => toggleService(s)} />
                {s}
              </label>
            ))}
          </div>

          <label>
            How did you find us?
            <select name="source" value={values.source} onChange={handleChange}>
              <option value="">Select source</option>
              {['Walk-in', 'Reference', 'Online', 'Others'].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <h3 className="authsec">4. Account Password</h3>
          <div className="authcols">
            <PasswordField label="Password" name="password" value={values.password} onChange={handleChange} autoComplete="new-password" minLength={8} />
            <PasswordField label="Confirm Password" name="confirm" value={values.confirm} onChange={handleChange} autoComplete="new-password" minLength={8} />
          </div>

          <label className="check">
            <input required type="checkbox" name="agree" checked={values.agree} onChange={handleChange} />
            I / We confirm the above information is true, correct and complete, and authorize Dharshini Tax Financial Consultancy Pvt Ltd to provide the selected services and contact me / us by phone, email or WhatsApp.
          </label>

          <motion.button className="btn primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            Create Client Account
          </motion.button>
          <div className={`status${status.error ? ' error' : ''}`} role="status">{status.text}</div>
        </form>

        <p className="authfoot">
          Already a client? <Link to="/client/login" className="authlink">Client Login</Link>
        </p>
      </div>
    </AuthLayout>
  )
}
