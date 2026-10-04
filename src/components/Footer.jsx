import { NavLink } from 'react-router-dom'
import { site, navLinks } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="container foot">
        <div>
          <div className="brand foot-brand">
            <img className="brand-logo" src="/logo.png" alt={site.fullName} />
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
      <div className="container copy">© {year} {site.fullName}. All rights reserved.</div>
    </footer>
  )
}
