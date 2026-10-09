import type { ProjectStatus } from "@/types/project"

type ProjectStatusProps = {
  status: ProjectStatus
  label: string
}

export function ProjectStatusBadge({ status, label }: ProjectStatusProps) {
  return (
    <span className={`project-status project-status--${status}`}>
      <span className="project-status-marker" aria-hidden />
      <span>{label}</span>
    </span>
  )
}
