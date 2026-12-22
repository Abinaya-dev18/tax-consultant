import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AuthLayout from '../components/AuthLayout.jsx'
import PasswordField from '../components/PasswordField.jsx'
import { post } from '../api.js'
import { courseOptions, studentPortalCourses, studentFeatures } from '../data/site.js'

const empty = {
  name: '', mobile: '', email: '', dob: '', qualification: '', city: '',
  course: '', mode: 'Online', password: '', confirm: '', agree: false,
}

export default function StudentRegister() {
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState({ text: '', error: false })

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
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
      const { studentId } = await post('/auth/student/register', rest)
      setStatus({ text: `Registration successful. Your Student ID is ${studentId}. Log in with it, your email or your mobile number.`, error: false })
      setValues(empty)
    } catch (err) {
      setStatus({ text: err.message, error: true })
    }
  }

  return (
    <AuthLayout
      eyebrow="STUDENT REGISTRATION"
      title="Start Your"
      highlight="Learning Journey"
      tagline="Create your account to join our courses"
      items={studentPortalCourses}
      chips={studentFeatures}
    >
      <div className="formcard authcard">
        <h2>New Student Registration</h2>
        <p className="authsub">Fill in your details to create your student account.</p>

        <form onSubmit={handleSubmit}>
          <div className="authcols">
            <label>
              Full Name
              <input required name="name" value={values.name} onChange={handleChange} autoComplete="name" />
            </label>
            <label>
              Mobile Number
              <input required name="mobile" inputMode="tel" value={values.mobile} onChange={handleChange} autoComplete="tel" />
            </label>
            <label>
              Email Address
              <input required type="email" name="email" value={values.email} onChange={handleChange} autoComplete="email" />
            </label>
            <label>
              Date of Birth
              <input type="date" name="dob" value={values.dob} onChange={handleChange} />
            </label>
            <label>
              Qualification
              <input name="qualification" value={values.qualification} onChange={handleChange} />
            </label>
            <label>
              City
              <input name="city" value={values.city} onChange={handleChange} />
            </label>
          </div>

          <label>
            Course Selection
            <select required name="course" value={values.course} onChange={handleChange}>
              <option value="">Select a course</option>
              {courseOptions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>

          <fieldset className="authradios">
            <legend>Mode of Learning</legend>
            {['Online', 'Offline'].map((m) => (
              <label key={m} className="check">
                <input type="radio" name="mode" value={m} checked={values.mode === m} onChange={handleChange} />
                {m}
              </label>
            ))}
          </fieldset>

          <div className="authcols">
            <PasswordField label="Password" name="password" value={values.password} onChange={handleChange} autoComplete="new-password" minLength={8} />
            <PasswordField label="Confirm Password" name="confirm" value={values.confirm} onChange={handleChange} autoComplete="new-password" minLength={8} />
          </div>

          <label className="check">
            <input required type="checkbox" name="agree" checked={values.agree} onChange={handleChange} />
            I confirm the details above are correct and agree to be contacted by phone, email or WhatsApp.
          </label>

          <motion.button className="btn primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            Create Student Account
          </motion.button>
          <div className={`status${status.error ? ' error' : ''}`} role="status">{status.text}</div>
        </form>

        <p className="authfoot">
          Already registered? <Link to="/student/login" className="authlink">Student Login</Link>
        </p>
      </div>
    </AuthLayout>
  )
}
