import { credentials, awards } from '../data/content'

export default function Credentials() {
  return (
    <section className="section" id="credentials">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">05 — Credentials</span>
          <h2 className="section-title">Certifications, education &amp; <em>recognition</em>.</h2>
        </div>

        <div className="cred-grid">
          {credentials.map((c) => (
            <div className="cred-card reveal" key={c.group}>
              <h3>{c.group}</h3>
              <ul>
                {c.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="awards-wrap reveal">
          <span className="eyebrow" style={{ marginBottom: '1rem', display: 'flex' }}>
            Awards &amp; recognition
          </span>
          <div className="awards-list">
            {awards.map((a) => (
              <span className="award" key={a}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
