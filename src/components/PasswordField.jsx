import { useState } from 'react'
import Icon from './Icon.jsx'

export default function PasswordField({ label, name, value, onChange, autoComplete, minLength }) {
  const [show, setShow] = useState(false)

  return (
    <label>
      {label}
      <span className="pwfield">
        <input
          required
          name={name}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          minLength={minLength}
        />
        <button
          type="button"
          className="pwtoggle"
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow((s) => !s)}
        >
          <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
        </button>
      </span>
    </label>
  )
}
