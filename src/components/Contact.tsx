import { site } from '../content/site'
import { Reveal } from './ui/Reveal'

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <p className="mono section-label">Contact</p>
          <h2 className="contact-title" id="contact-title">
            Have something in mind?
            <br />
            <em>Let's make it.</em>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="contact-actions">
            <a className="contact-button" href={`mailto:${site.email}`}>
              {site.email} <span aria-hidden="true">↗</span>
            </a>
            <p className="contact-note">
              Open to collaboration, freelance work, and full-time roles.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
