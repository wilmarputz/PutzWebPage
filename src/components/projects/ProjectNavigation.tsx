import Link from "next/link"

import {
  getAdjacentProjects,
  getProjectTranslation,
  projectsUiCopy,
} from "@/content/projects"
import type { Project, ProjectLocale } from "@/types/project"

type ProjectNavigationProps = {
  project: Project
  locale: ProjectLocale
}

export function ProjectNavigation({ project, locale }: ProjectNavigationProps) {
  const ui = projectsUiCopy[locale]
  const { previous, next, index, total } = getAdjacentProjects(project.slug)

  return (
    <nav className="project-detail-nav" aria-label={ui.openProject}>
      <p className="project-detail-position">
        {ui.projectPosition(index + 1, total)}
      </p>

      <div className="project-detail-nav-grid">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="project-detail-nav-link project-detail-nav-link--prev"
          >
            <span>← {ui.previousProject}</span>
            <strong>{getProjectTranslation(previous, locale).title}</strong>
          </Link>
        ) : (
          <span />
        )}

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="project-detail-nav-link project-detail-nav-link--next"
          >
            <span>{ui.nextProject} →</span>
            <strong>{getProjectTranslation(next, locale).title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </nav>
  )
}
