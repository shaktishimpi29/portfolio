import { profile, metrics } from '../data/content'
import { GitHub, Mail, Arrow } from './icons'

export default function Hero() {
  const goWork = (e) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Split the name so the surname can take the accent treatment
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.join(' ')

  return (
    <header className="hero section" id="top">
      <div className="container hero-stagger">
        <div className="credentials">
          {profile.credentials.map((c) => (
            <span className="cred-chip" key={c}>{c}</span>
          ))}
        </div>

        <h1>
          <span className="ln">{first}</span>
          <span className="ln accent">{last}</span>
        </h1>

        <p className="role">{profile.title}</p>

        <p className="tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a className="btn btn--primary" href={profile.github} target="_blank" rel="noreferrer">
            <GitHub /> GitHub
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            <Mail /> Email
          </a>
          <a className="btn" href="#projects" onClick={goWork}>
            See Work <Arrow />
          </a>
        </div>

        <div className="metrics">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="v">{m.value}</div>
              <div className="l">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
