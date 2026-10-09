import type { ProjectLocale, ProjectsUiCopy } from "@/types/project"

const LOCALES: ProjectLocale[] = ["en", "pt", "de"]

type ProjectsIndexHeaderProps = {
  ui: ProjectsUiCopy
  locale: ProjectLocale
  onLocaleChange: (locale: ProjectLocale) => void
}

export function ProjectsIndexHeader({
  ui,
  locale,
  onLocaleChange,
}: ProjectsIndexHeaderProps) {
  return (
    <header className="projects-index-header">
      <div className="projects-index-header-copy">
        <h1 className="projects-index-title">{ui.pageTitle}</h1>
        <p className="projects-index-intro whitespace-pre-line">{ui.pageIntro}</p>
      </div>

      <label className="projects-locale">
        <span>{ui.languageLabel}</span>
        <select
          value={locale}
          onChange={(event) =>
            onLocaleChange(event.target.value as ProjectLocale)
          }
          aria-label={ui.languageLabel}
        >
          {LOCALES.map((code) => (
            <option key={code} value={code}>
              {code.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
    </header>
  )
}
