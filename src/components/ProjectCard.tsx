import type { Project } from '../content/projects'
import { useReveal } from '../hooks/useReveal'

type ProjectCardProps = {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const {
    title,
    category,
    description,
    stack,
    repo,
    live,
    image,
    featured,
    private: isPrivate,
  } = project
  const reveal = useReveal<HTMLElement>({
    direction: index % 2 === 0 ? 'right' : 'left',
    delay: (index % 2) * 120,
  })

  return (
    <article
      ref={reveal.ref}
      className={`project${featured ? ' project--featured' : ''} ${reveal.className}`}
      style={reveal.style}
    >
      <div className="project-media">
        {image ? (
          <img
            className="project-image"
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            width="1600"
            height="900"
          />
        ) : (
          <div className="project-image project-image--empty" aria-hidden="true">
            <span className="mono">Preview / TODO</span>
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{category}</span>
        </div>

        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <div className="project-foot">
          <p className="project-stack">{stack.join(' · ')}</p>
          <div className="project-links">
            {live ? (
              <a className="project-link" href={live} target="_blank" rel="noreferrer">
                Live <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {repo ? (
              <a className="project-link" href={repo} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {isPrivate ? <span className="project-private">Private</span> : null}
          </div>
        </div>
      </div>
    </article>
  )
}
