import type { ProjectGroupMeta, ProjectLocale } from "@/types/project"

type ProjectsGroupHeaderProps = {
  group: ProjectGroupMeta
  locale: ProjectLocale
}

export function ProjectsGroupHeader({
  group,
  locale,
}: ProjectsGroupHeaderProps) {
  const copy = group.translations[locale]

  return (
    <header className="projects-group-header">
      <h2 className="projects-group-index">
        {group.index} / {copy.title}
      </h2>
      <p className="projects-group-description">{copy.description}</p>
    </header>
  )
}
