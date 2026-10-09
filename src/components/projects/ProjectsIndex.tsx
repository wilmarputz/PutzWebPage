"use client"

import {
  getProjectsByGroup,
  projectGroups,
  projectsUiCopy,
} from "@/content/projects"

import { ProjectRow } from "./ProjectRow"
import { ProjectsGroupHeader } from "./ProjectsGroupHeader"
import { ProjectsIndexHeader } from "./ProjectsIndexHeader"
import { ProjectsNav } from "./ProjectsNav"
import { useProjectLocale } from "./useProjectLocale"

import "./Projects.css"

function padIndex(order: number) {
  return String(order).padStart(2, "0")
}

export function ProjectsIndex() {
  const [locale, setLocale] = useProjectLocale()
  const ui = projectsUiCopy[locale]

  const selected = getProjectsByGroup("selected-builds")
  const realPeople = getProjectsByGroup("built-for-real-people")
  const experiments = getProjectsByGroup("experiments-and-ideas")

  return (
    <div className="projects-page">
      <ProjectsNav />

      <main className="projects-index page-gutter">
        <ProjectsIndexHeader
          ui={ui}
          locale={locale}
          onLocaleChange={setLocale}
        />

        <section
          id="selected-builds"
          className="projects-group"
          aria-label={projectGroups[0].translations[locale].title}
        >
          <ProjectsGroupHeader group={projectGroups[0]} locale={locale} />
          {selected.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              locale={locale}
              indexLabel={padIndex(project.order)}
            />
          ))}
        </section>

        <section
          className="projects-group"
          aria-label={projectGroups[1].translations[locale].title}
        >
          <ProjectsGroupHeader group={projectGroups[1]} locale={locale} />
          {realPeople.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              locale={locale}
              indexLabel={padIndex(project.order)}
            />
          ))}
        </section>

        <section
          className="projects-group"
          aria-label={projectGroups[2].translations[locale].title}
        >
          <ProjectsGroupHeader group={projectGroups[2]} locale={locale} />
          {experiments.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              locale={locale}
              indexLabel={padIndex(project.order)}
            />
          ))}
        </section>
      </main>
    </div>
  )
}
