import type { Project, ProjectLocale } from "@/types/project"

type ProjectRowVisualProps = {
  project: Project
  locale: ProjectLocale
}

export function ProjectRowVisual({ project, locale }: ProjectRowVisualProps) {
  const image = project.images[0]
  if (!image || project.visual.imagePlacement === "none") {
    return (
      <div className="project-row-visual project-row-visual--empty" aria-hidden>
        <span className="project-row-visual-accent" data-accent={project.visual.accent} />
      </div>
    )
  }

  return (
    <div
      className={`project-row-visual project-row-visual--${project.visual.imagePlacement}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt[locale]}
        className={`project-row-image project-row-image--${image.kind}`}
        loading={image.priority ? "eager" : "lazy"}
      />
      {project.visual.accent ? (
        <span
          className="project-row-visual-accent"
          data-accent={project.visual.accent}
          aria-hidden
        />
      ) : null}
    </div>
  )
}
