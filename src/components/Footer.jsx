import { NavLink } from 'react-router-dom'
import { site, navLinks } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="container foot">
        <div>
          <div className="brand">
            <span className="mark">DT</span>
            <span>
              <b>{site.name}</b>
              <small>FINANCIAL CONSULTANCY PVT LTD</small>
            </span>
          </div>
          <p>{site.tagline}</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div>
          <h4>Contact</h4>
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp: {site.whatsappDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{site.addressInline}</p>
        </div>
      </div>
      <div className="container copy">© {year} {site.fullName}. All rights reserved.</div>
    </footer>
  )
}
