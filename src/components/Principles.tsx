import { principles } from '../content/principles'
import { useReveal } from '../hooks/useReveal'
import { Section } from './ui/Section'

function PrincipleRow({
  principle,
  index,
}: {
  principle: { title: string; description: string }
  index: number
}) {
  const reveal = useReveal<HTMLLIElement>({ direction: 'up', delay: index * 90 })

  return (
    <li
      ref={reveal.ref}
      className={`principle ${reveal.className}`}
      style={reveal.style}
    >
      <span className="principle-index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="principle-title">{principle.title}</h3>
      <p className="principle-desc">{principle.description}</p>
    </li>
  )
}

export function Principles() {
  return (
    <Section
      id="approach"
      label="Approach"
      title={
        <>
          How I <em>work.</em>
        </>
      }
    >
      <ol className="principles">
        {principles.map((principle, index) => (
          <PrincipleRow key={principle.title} principle={principle} index={index} />
        ))}
      </ol>
    </Section>
  )
}
