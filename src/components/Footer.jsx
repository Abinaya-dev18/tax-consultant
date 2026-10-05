import { NavLink } from 'react-router-dom'
import { site, navLinks, services } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="container foot">
        <div>
          <div className="brand foot-brand">
            <img className="brand-symbol" src="/logo.png" alt="" />
            <img className="brand-word" src="/logo-wordmark.png" alt={site.fullName} />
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
          <h4>Our Services</h4>
          {services.slice(0, 6).map((s) => (
            <NavLink key={s.num} to="/services">{s.title}</NavLink>
          ))}
        </div>

        <div>
          <h4>Contact</h4>
          <a href={`tel:${site.phone}`}><Icon name="phone" size={14} /> {site.phoneDisplay}</a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={14} /> {site.whatsappDisplay}
          </a>
          <a href={`mailto:${site.email}`}><Icon name="mail" size={14} /> {site.email}</a>
          <div className="foot-branch">
            <span>Corporate Office</span>
            <p>{site.corporateAddressInline}</p>
          </div>
          <div className="foot-branch">
            <span>Branch Office</span>
            <p>{site.addressInline}</p>
          </div>
        </div>
      </div>
      <div className="container copy">
        <span>© {year} {site.fullName}. All rights reserved.</span>
        <span className="disclaimer">
          Information on this website is for general reference only and is not professional advice.
        </span>
      </div>
    </footer>
  )
}
