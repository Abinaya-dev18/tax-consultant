import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon.jsx'
import PasswordField from './PasswordField.jsx'

export default function LoginCard({ title, subtitle, idLabel, registerTo, registerTitle, registerText, tilesTitle, tiles }) {
  const [values, setValues] = useState({ id: '', password: '', remember: false })
  const [status, setStatus] = useState('')

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Connect your authentication API here.
    setStatus('Login service is not connected in this build. No account has been verified.')
  }

  return (
    <div className="formcard authcard">
      <div className="authheader">
  <span className="authicon">
    <Icon name="user" size={26} />
  </span>
  <h2>{title}</h2>
</div>
      <p className="authsub">{subtitle}</p>

      <form onSubmit={handleSubmit}>
        <label>
          {idLabel}
          <input required name="id" value={values.id} onChange={handleChange} autoComplete="username" />
        </label>
        <PasswordField
          label="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          autoComplete="current-password"
        />
        <div className="authrow">
          <label className="check">
            <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
            Remember Me
          </label>
          <Link to="/contact" className="authlink">Forgot Password?</Link>
        </div>
        <motion.button className="btn primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Icon name="logIn" size={18} />&nbsp; Login
        </motion.button>
        <div className="status" role="status">{status}</div>
      </form>

      <div className="author"><span>OR</span></div>

      <Link to={registerTo} className="authreg">
        <i><Icon name="userPlus" size={18} /></i>
        <span>
          <b>{registerTitle}</b>
          <small>{registerText}</small>
        </span>
      </Link>

      <div className="authtiles">
        <h3>{tilesTitle}</h3>
        <div>
          {tiles.map((t) => (
            <div key={t.label} className="authtile">
              <i><Icon name={t.icon} size={20} /></i>
              <b>{t.label}</b>
              {t.sub && <small>{t.sub}</small>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
