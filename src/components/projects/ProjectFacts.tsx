import { projectsUiCopy } from "@/content/projects"
import type { Project, ProjectLocale } from "@/types/project"

type ProjectFactsProps = {
  project: Project
  locale: ProjectLocale
}

export function ProjectFacts({ project, locale }: ProjectFactsProps) {
  const ui = projectsUiCopy[locale]
  const linkLabel = project.externalUrl
    ? project.externalUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null

  return (
    <section className="project-detail-section">
      <h2 className="project-detail-heading">{ui.factsHeading}</h2>
      <dl className="project-facts">
        <div>
          <dt>{ui.factYear}</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>{ui.factType}</dt>
          <dd>{project.primaryType}</dd>
        </div>
        <div>
          <dt>{ui.factStatus}</dt>
          <dd>{ui.statusLabels[project.status]}</dd>
        </div>
        {linkLabel ? (
          <div>
            <dt>{ui.factLink}</dt>
            <dd>
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {linkLabel}
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  )
}
