import { journey } from '../content/journey'
import type { JourneyItem } from '../content/journey'
import { useReveal } from '../hooks/useReveal'
import { Section } from './ui/Section'

function JourneyRow({ item, index }: { item: JourneyItem; index: number }) {
  const reveal = useReveal<HTMLElement>({
    direction: index % 2 === 0 ? 'left' : 'right',
    delay: index * 80,
  })

  return (
    <article
      ref={reveal.ref}
      className={`journey-item ${reveal.className}`}
      style={reveal.style}
    >
      <p className="journey-period">{item.period}</p>
      <div>
        <h3 className="journey-title">{item.title}</h3>
        <p className="journey-desc">{item.description}</p>
      </div>
      <p className="journey-kind">{item.kind}</p>
    </article>
  )
}

export function Journey() {
  return (
    <Section
      id="journey"
      label="Journey"
      title={
        <>
          Learning by <em>building.</em>
        </>
      }
      intro="From curiosity to a habit of designing, making, and shipping my own projects."
    >
      <div className="journey">
        {journey.map((item, index) => (
          <JourneyRow key={item.title} item={item} index={index} />
        ))}
      </div>
    </Section>
  )
}
