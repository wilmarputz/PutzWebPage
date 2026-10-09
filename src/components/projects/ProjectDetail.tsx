"use client"

import Link from "next/link"

import {
  getProjectTranslation,
  projectsUiCopy,
} from "@/content/projects"
import type { Project } from "@/types/project"

import { ProjectFacts } from "./ProjectFacts"
import {
  ProjectGallery,
  ProjectHeroImage,
  ProjectMediaProvider,
} from "./ProjectMedia"
import { ProjectNavigation } from "./ProjectNavigation"
import { ProjectsNav } from "./ProjectsNav"
import { ProjectStatusBadge } from "./ProjectStatus"
import { useProjectLocale } from "./useProjectLocale"

import "./Projects.css"

type ProjectDetailProps = {
  project: Project
}

const LOCALES = ["en", "pt", "de"] as const

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [locale, setLocale] = useProjectLocale()
  const ui = projectsUiCopy[locale]
  const copy = getProjectTranslation(project, locale)

  return (
    <div className="projects-page">
      <ProjectsNav />

      <main className="project-detail page-gutter">
        <ProjectMediaProvider
          images={project.images}
          locale={locale}
          closeLabel={ui.closeImage}
          previousLabel={ui.previousProject}
          nextLabel={ui.nextProject}
          openImageLabel={ui.openImage}
        >
          <div className="project-detail-toolbar">
            <Link href="/projects" className="project-detail-back">
              ← {ui.backToProjects}
            </Link>

            <label className="projects-locale">
              <span>{ui.languageLabel}</span>
              <select
                value={locale}
                onChange={(event) =>
                  setLocale(event.target.value as typeof locale)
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
          </div>

          <header className="project-detail-header">
            <p className="project-detail-kicker">
              {project.primaryType} / {project.year} /{" "}
              {ui.statusLabels[project.status]}
            </p>
            <h1 className="project-detail-title">{copy.title}</h1>
            <p className="project-detail-intro whitespace-pre-line">
              {copy.intro}
            </p>

            <div className="project-detail-actions">
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  className="project-detail-action"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.visitWebsite}
                </a>
              ) : null}
              {(
                project.repositoryUrls ??
                (project.repositoryUrl ? [project.repositoryUrl] : [])
              ).map((url, index, list) => (
                <a
                  key={url}
                  href={url}
                  className="project-detail-action project-detail-action--ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {list.length > 1
                    ? `${ui.viewRepository} ${index + 1}`
                    : ui.viewRepository}
                </a>
              ))}
            </div>
          </header>

          <ProjectHeroImage />

          <section className="project-detail-section">
            <h2 className="project-detail-heading">{ui.whatWasIt}</h2>
            <p className="project-detail-body whitespace-pre-line">
              {copy.whatWasIt}
            </p>
          </section>

          {copy.whatIBuilt && copy.whatIBuilt.length > 0 ? (
            <section className="project-detail-section">
              <h2 className="project-detail-heading">{ui.whatIBuilt}</h2>
              <ul className="project-detail-list">
                {copy.whatIBuilt.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <ProjectGallery heading={ui.theBuild} />

          <section className="project-detail-section">
            <h2 className="project-detail-heading">{ui.statusHeading}</h2>
            <div className="project-detail-status-row">
              <ProjectStatusBadge
                status={project.status}
                label={ui.statusLabels[project.status]}
              />
              {copy.statusNote ? (
                <p className="project-detail-body">{copy.statusNote}</p>
              ) : null}
            </div>
          </section>

          <ProjectFacts project={project} locale={locale} />
          <ProjectNavigation project={project} locale={locale} />
        </ProjectMediaProvider>
      </main>
    </div>
  )
}
