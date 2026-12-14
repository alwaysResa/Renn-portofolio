import { site } from '../content/site'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function About() {
  return (
    <Section
      id="about"
      label="About"
      title={
        <>
          Design and code, <em>one person.</em>
        </>
      }
      intro="A software engineer who likes the whole arc of a product, from the first sketch to the deployed thing."
    >
      <div className="about-grid">
        <Reveal direction="left" className="about-copy">
          <p>
            I'm <strong>Rendra Adinata</strong>, a software engineer and the
            founder of <strong>RESA AI</strong>.
          </p>
          <p>
            I like the whole arc of a product: finding the real problem, shaping
            the interface, and writing the code that makes it hold up.
          </p>
        </Reveal>

        <Reveal direction="right" delay={100} className="about-facts-wrap">
          <dl className="about-facts">
            <div className="about-fact">
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
            <div className="about-fact">
              <dt>Working</dt>
              <dd>Remote</dd>
            </div>
            <div className="about-fact">
              <dt>Contact</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
