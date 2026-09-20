import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { site, navLinks } from '../data/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container navwrap">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="mark">DT</span>
          <span>
            <b>{site.name}</b>
            <small>FINANCIAL CONSULTANCY PVT LTD</small>
          </span>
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
                  Chat on WhatsApp
                </a>
              </div>
            </nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
