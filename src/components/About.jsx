import { about, facts } from '../data/content'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">01 — About</span>
          <h2 className="section-title">
            Where derivatives trading meets <em>enterprise delivery</em>.
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-prose reveal">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="facts reveal">
            {facts.map((f) => (
              <div className="fact" key={f.label}>
                <div className="l">{f.label}</div>
                <div className="v">{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
