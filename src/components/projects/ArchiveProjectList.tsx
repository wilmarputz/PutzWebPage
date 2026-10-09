import { getProjectTranslation, projectsUiCopy } from "@/content/projects"
import type { Project, ProjectLocale } from "@/types/project"

import { ProjectStatusBadge } from "./ProjectStatus"

type ArchiveProjectListProps = {
  projects: Project[]
  locale: ProjectLocale
}

export function ArchiveProjectList({
  projects,
  locale,
}: ArchiveProjectListProps) {
  const ui = projectsUiCopy[locale]

  return (
    <ul className="archive-project-list">
      {projects.map((project) => {
        const copy = getProjectTranslation(project, locale)

        return (
          <li key={project.id} className="archive-project-item">
            <div className="archive-project-main">
              <p className="archive-project-name">{copy.title}</p>
              <p className="archive-project-type">{project.primaryType}</p>
            </div>
            <div className="archive-project-side">
              {project.year !== "—" ? (
                <span className="archive-project-year">{project.year}</span>
              ) : null}
              <ProjectStatusBadge
                status={project.status}
                label={ui.statusLabels[project.status]}
              />
            </div>
            <p className="archive-project-description">{copy.shortDescription}</p>
          </li>
        )
      })}
    </ul>
  )
}
