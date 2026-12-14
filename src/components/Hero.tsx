import { site } from '../content/site'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-cursor" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 2.5 20 12l-7.1 1.9L9.6 20 5 2.5Z" />
        </svg>
      </div>
      <div className="container">
        <div className="hero-inner">
          <div className="hero-main">
            <h1 className="hero-title" id="hero-title">
              <span className="hero-title-line">
                Ren<span className="hero-title-accent">dra</span>
              </span>
              <span className="hero-title-line">Adinata</span>
            </h1>
            <div className="hero-actions">
              <a className="button button--solid" href="#work">
                See projects
              </a>
              {site.resume ? (
                <a className="button button--ghost" href={site.resume} download>
                  Download resume
                </a>
              ) : (
                <span className="button button--ghost is-disabled" aria-disabled="true">
                  Resume soon
                </span>
              )}
            </div>
          </div>
          <div className="hero-portrait" tabIndex={0}>
            <img
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width="1086"
              height="1448"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
