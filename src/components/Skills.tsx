import { skillGroups } from '../content/skills'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title={
        <>
          Tools I <em>reach for.</em>
        </>
      }
      intro="What I use today, and what I keep sharpening through projects."
    >
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            direction={index % 2 === 0 ? 'left' : 'right'}
            delay={index * 80}
            className="skill-group"
          >
            <h3 className="skill-group-title">{group.title}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li className="skill-item" key={item.name}>
                  <span>{item.name}</span>
                  <span>{item.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
