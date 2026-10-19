import Reveal from './Reveal.jsx'
import AnimatedBackground from './AnimatedBackground.jsx'
import Icon from './Icon.jsx'

/**
 * Two-panel layout for login / registration pages:
 * navy brand panel on the left, form card (children) on the right.
 */
export default function AuthLayout({ eyebrow, title, highlight, tagline, items, chips, children }) {
  return (
    <section className="authpage">
      <div className="container authgrid">
        <Reveal className="authside" as="aside">
          <AnimatedBackground variant="dark" />
          <div className="authside-in">
            <p className="eyebrow">{eyebrow}</p>
            <h1>
              {title} <span>{highlight}</span>
            </h1>
            <p className="authtag">{tagline}</p>
            <ul className="authlist">
              {items.map((it) => (
                <li key={it.label}>
                  <i><Icon name={it.icon} size={18} /></i>
                  <span>{it.label}</span>
                </li>
              ))}
            </ul>
            {chips && (
              <div className="authchips">
                {chips.map((c) => <span key={c}>{c}</span>)}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>{children}</Reveal>
      </div>
    </section>
  )
}
