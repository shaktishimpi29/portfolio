import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="section section--band" id="skills">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">02 — Skills</span>
          <h2 className="section-title">A quant-and-delivery <em>toolkit</em>.</h2>
          <p>
            Twenty years of enterprise program delivery on one side, a working
            options-trading and Python quant stack on the other.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group, i) => (
            <div className="skill-card reveal" key={group.group} style={{ transitionDelay: `${i * 60}ms` }}>
              <h3>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                {group.group}
              </h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
