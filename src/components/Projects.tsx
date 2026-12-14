import { projects } from '../content/projects'
import { ProjectCard } from './ProjectCard'
import { Section } from './ui/Section'

export function Projects() {
  return (
    <Section
      id="work"
      label="Work"
      title={
        <>
          Things I've <em>built.</em>
        </>
      }
      intro="Personal projects and products made to learn, experiment, and be useful."
    >
      <div className="projects">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
