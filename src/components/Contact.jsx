import { profile } from '../data/content'
import { Mail, LinkedIn, GitHub, Pin, Badge } from './icons'

export default function Contact() {
  const items = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkedIn, label: 'LinkedIn', value: 'in/shaktishimpi', href: profile.linkedin },
    { icon: GitHub, label: 'GitHub', value: 'shaktishimpi29', href: profile.github },
    { icon: Badge, label: 'Credly Badges', value: 'Verified certifications', href: profile.credly },
    { icon: Pin, label: 'Location', value: profile.location, href: null },
  ]

  return (
    <section className="section section--band" id="contact">
      <div className="container">
        <div className="contact-wrap">
          <div className="reveal">
            <span className="eyebrow">06 — Contact</span>
            <h2 className="contact-lead">
              Let’s talk <em>trading technology</em>.
            </h2>
            <p className="contact-sub">
              Open to Trading Technology PM and quant-platform roles at prop trading
              firms, hedge funds, and capital markets technology organizations.
            </p>
          </div>

          <div className="contact-list reveal">
            {items.map((it) => {
              const Inner = (
                <>
                  <span className="ic"><it.icon /></span>
                  <span>
                    <span className="l" style={{ display: 'block' }}>{it.label}</span>
                    <span className="v">{it.value}</span>
                  </span>
                </>
              )
              return it.href ? (
                <a className="contact-item" key={it.label} href={it.href} target={it.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
                  {Inner}
                </a>
              ) : (
                <div className="contact-item" key={it.label}>{Inner}</div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
