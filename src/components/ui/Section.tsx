import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionProps = {
  id: string
  label: string
  title: ReactNode
  intro?: string
  children: ReactNode
}

export function Section({ id, label, title, intro, children }: SectionProps) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal>
          <header className="section-head">
            <p className="mono section-label">{label}</p>
            <h2 className="section-title" id={`${id}-title`}>
              {title}
            </h2>
            {intro ? <p className="section-intro">{intro}</p> : null}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
