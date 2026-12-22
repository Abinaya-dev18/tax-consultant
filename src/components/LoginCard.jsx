import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon.jsx'
import PasswordField from './PasswordField.jsx'
import { post, saveSession } from '../api.js'

export default function LoginCard({ role, title, subtitle, idLabel, registerTo, registerTitle, registerText, tilesTitle, tiles }) {
  const [values, setValues] = useState({ id: '', password: '' })
  const [status, setStatus] = useState('')

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('Signing in…')
    try {
      const { token, user, expiresAt } = await post(`/auth/${role}/login`, values)
      saveSession(token, user, expiresAt)
      setStatus(`Login successful. Welcome, ${user.name}.`)
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <div className="formcard authcard">
      <span className="authicon"><Icon name="user" size={26} /></span>
      <h2>{title}</h2>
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
