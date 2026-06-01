import { profile } from '../data/content'
import { GitHub, LinkedIn, Mail, Badge } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div>
          <div className="f-brand">{profile.name}</div>
          <div className="f-meta">{profile.title.split('·')[0].trim()} · {profile.location}</div>
        </div>

        <div className="f-meta">© {year} {profile.name}. Built with React + Vite.</div>

        <div className="f-social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
          <a href={profile.credly} target="_blank" rel="noreferrer" aria-label="Credly"><Badge /></a>
        </div>
      </div>
    </footer>
  )
}
