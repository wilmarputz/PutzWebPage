import Link from "next/link"

import { getProjectTranslation, projectsUiCopy } from "@/content/projects"
import type { Project, ProjectLocale } from "@/types/project"

import { PixelArrow } from "./PixelArrow"
import { ProjectRowVisual } from "./ProjectRowVisual"
import { ProjectStatusBadge } from "./ProjectStatus"
import { ProjectTypeLabel } from "./ProjectTypeLabel"

type ProjectRowProps = {
  project: Project
  locale: ProjectLocale
  indexLabel: string
}

export function ProjectRow({ project, locale, indexLabel }: ProjectRowProps) {
  const copy = getProjectTranslation(project, locale)
  const ui = projectsUiCopy[locale]
  const href = project.hasDetailPage
    ? `/projects/${project.slug}`
    : `#${project.slug}`

  return (
    <Link
      id={project.slug}
      href={href}
      className={[
        "project-row",
        `project-row--${project.visual.size}`,
        `project-row--${project.visual.background}`,
        `project-row--image-${project.visual.imagePlacement}`,
      ].join(" ")}
      aria-label={`${ui.openProject}: ${copy.title}`}
    >
      <div className="project-row-meta">
        <span className="project-row-index">
          {indexLabel} / {project.year}
        </span>
        <PixelArrow className="project-row-arrow" />
      </div>

      <div className="project-row-main">
        <div className="project-row-copy">
          <h3 className="project-row-title">{copy.title}</h3>
          <div className="project-row-labels">
            <ProjectTypeLabel
              primary={project.primaryType}
              secondary={project.secondaryType}
            />
            <ProjectStatusBadge
              status={project.status}
              label={ui.statusLabels[project.status]}
            />
          </div>
          <p className="project-row-description">{copy.shortDescription}</p>
        </div>

        <ProjectRowVisual project={project} locale={locale} />
      </div>
    </Link>
  )
}
