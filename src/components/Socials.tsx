import { socials } from '../content/socials'
import { useReveal } from '../hooks/useReveal'
import { Section } from './ui/Section'

function SocialRow({
  social,
  index,
}: {
  social: { label: string; note: string; href: string }
  index: number
}) {
  const reveal = useReveal<HTMLLIElement>({
    direction: 'right',
    delay: index * 70,
  })

  const content = (
    <>
      <span className="social-label">{social.label}</span>
      <span className="social-note">{social.note}</span>
      <span className="social-arrow" aria-hidden="true">
        ↗
      </span>
    </>
  )

  return (
    <li
      ref={reveal.ref}
      className={`social ${reveal.className}`}
      style={reveal.style}
    >
      {social.href ? (
        <a
          className="social-link"
          href={social.href}
          target={social.href.startsWith('http') ? '_blank' : undefined}
          rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
        >
          {content}
        </a>
      ) : (
        <span className="social-link is-disabled" title="Profile link coming soon">
          {content}
        </span>
      )}
    </li>
  )
}

export function Socials() {
  return (
    <Section
      id="elsewhere"
      label="Elsewhere"
      title={
        <>
          Find me <em>elsewhere.</em>
        </>
      }
      intro="Follow what I'm building, or reach out on a platform you already use."
    >
      <ul className="socials">
        {socials.map((social, index) => (
          <SocialRow key={social.label} social={social} index={index} />
        ))}
      </ul>
    </Section>
  )
}
