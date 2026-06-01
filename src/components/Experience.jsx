import { experience } from '../data/content'

export default function Experience() {
  return (
    <section className="section section--band" id="experience">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">04 — Experience</span>
          <h2 className="section-title">Twenty years of <em>high-stakes delivery</em>.</h2>
          <p>
            Enterprise program leadership at IBM and TCS — managing $5M+ budgets
            and 25+ person global teams — alongside an active derivatives trading
            practice since 2006.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article className="exp-card reveal" key={job.role + job.org}>
              <div className="exp-top">
                <div>
                  <h3>{job.role}</h3>
                  <div className="exp-org">
                    {job.org} <span className="loc">· {job.location}</span>
                  </div>
                </div>
                <span className="exp-dates">{job.dates}</span>
              </div>

              {/* Simple roles: flat bullet list */}
              {job.bullets && (
                <ul className="exp-bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {/* IBM: multiple client engagements */}
              {job.engagements &&
                job.engagements.map((eng) => (
                  <div className="engagement" key={eng.client}>
                    <div className="engagement-head">
                      <h4>{eng.client}</h4>
                      <span className="d">{eng.dates}</span>
                    </div>
                    <ul className="exp-bullets">
                      {eng.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}

              {job.awards && <div className="exp-awards">★ {job.awards}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
