import { projects } from '../data/content'
import { Code, Arrow } from './icons'

// Render a link as clickable when it's a real URL, or a muted "add link" chip
// when it's still the PLACEHOLDER value (so the live site never looks broken).
function ProjectLink({ url, label, icon: Icon }) {
  if (!url) return null
  const isPlaceholder = url === 'PLACEHOLDER'
  if (isPlaceholder) {
    return (
      <span
        className="plink plink--placeholder"
        title="Add the real URL in src/data/content.js"
      >
        <Icon /> {label} — soon
      </span>
    )
  }
  return (
    <a className="plink" href={url} target="_blank" rel="noreferrer">
      <Icon /> {label}
    </a>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">03 — Projects</span>
          <h2 className="section-title">Built on <em>real market data</em>.</h2>
          <p>
            Independently built quant tooling and a published article. Code is
            available on request — repo and demo links go live as they’re shared.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((proj) => (
            <article className="project-card reveal" key={proj.title}>
              <span className="project-type">{proj.type}</span>
              <h3>{proj.title}</h3>
              <p className="desc">{proj.description}</p>

              {proj.bullets.length > 0 && (
                <ul className="pbullets">
                  {proj.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              <div className="tags">
                {proj.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>

              <div className="project-links">
                <ProjectLink url={proj.code} label="Code" icon={Code} />
                <ProjectLink url={proj.live} label={proj.code === null ? 'Read' : 'Live'} icon={Arrow} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
