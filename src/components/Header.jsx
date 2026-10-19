import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { site, navLinks, authLinks } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
    <div className="topbar">
      <div className="container topbar-in">
        <div className="topbar-links">
          <a href={`tel:${site.phone}`}><Icon name="phone" size={14} /> {site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}><Icon name="mail" size={14} /> {site.email}</a>
        </div>
        <span className="topbar-tag">{site.tagline}</span>
        <div className="topbar-auth">
          {authLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon name="user" size={14} /> {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
    <header className="site-header">
      <div className="container navwrap">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
          <img className="brand-symbol" src="/logo.png" alt="" />
          <img className="brand-word" src="/logo-wordmark.png" alt={site.fullName} />
        </NavLink>

        <button
          className="menu"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }}>
            ☰
          </motion.span>
        </button>

        <AnimatePresence>
          {(open || true) && (
            <nav className={open ? 'open' : ''}>
              <div className="nav-links">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="nav-actions">
                <a className="btn gold" href={`tel:${site.phone}`}>
                  Call Now
                </a>
                <a
                  className="btn wa"
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              </div>
            </nav>
          )}
        </AnimatePresence>

        <div className="header-deity">
          <img
            src="/assets/god.jpg"
            alt=""
            onError={(e) => { e.currentTarget.parentElement.style.display = 'none' }}
          />
        </div>
      </div>
    </header>
    </>
  )
}
