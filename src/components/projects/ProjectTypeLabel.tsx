type ProjectTypeLabelProps = {
  primary: string
  secondary?: string
}

export function ProjectTypeLabel({ primary, secondary }: ProjectTypeLabelProps) {
  return (
    <p className="project-type-label">
      <span>{primary}</span>
      {secondary ? <span> / {secondary}</span> : null}
    </p>
  )
}
