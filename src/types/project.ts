export type ProjectLocale = "en" | "pt" | "de"

export type ProjectStatus =
  | "live"
  | "still-developing"
  | "in-use"
  | "delivered"
  | "paused"
  | "archived"
  | "prototype"
  | "unclassified"

export type ProjectGroup =
  | "selected-builds"
  | "built-for-real-people"
  | "experiments-and-ideas"
  | "archive"

export type ProjectImageKind =
  | "screenshot"
  | "mobile-screenshot"
  | "project-photo"
  | "workflow"
  | "archive"
  | "pixel-art"
  | "document"
  | "placeholder"

export type ProjectRowSize = "large" | "standard" | "compact"

export type ProjectRowBackground = "black" | "orange" | "off-white"

export type ProjectImagePlacement = "right" | "left" | "center" | "full" | "none"

export type ProjectImage = {
  src: string
  kind: ProjectImageKind
  priority?: boolean
  alt: Record<ProjectLocale, string>
  caption?: Record<ProjectLocale, string>
}

export type ProjectLocalizedContent = {
  title: string
  shortDescription: string
  intro: string
  whatWasIt: string
  whatIBuilt?: string[]
  statusNote?: string
}

export type ProjectVisual = {
  size: ProjectRowSize
  background: ProjectRowBackground
  imagePlacement: ProjectImagePlacement
  accent?: string
}

export type Project = {
  id: string
  slug: string
  order: number
  year: string
  group: ProjectGroup
  status: ProjectStatus
  primaryType: string
  secondaryType?: string
  externalUrl?: string
  repositoryUrl?: string
  repositoryUrls?: string[]
  timelineId?: string
  hasDetailPage: boolean
  visual: ProjectVisual
  images: ProjectImage[]
  translations: Record<ProjectLocale, ProjectLocalizedContent>
}

export type ProjectGroupMeta = {
  id: ProjectGroup
  index: string
  translations: Record<
    ProjectLocale,
    {
      title: string
      description: string
    }
  >
}

export type ProjectsUiCopy = {
  pageLabel: string
  pageTitle: string
  pageIntro: string
  languageLabel: string
  openProject: string
  archiveLink: string
  backToProjects: string
  visitWebsite: string
  viewRepository: string
  whatWasIt: string
  whatIBuilt: string
  theBuild: string
  openImage: string
  closeImage: string
  statusHeading: string
  factsHeading: string
  factYear: string
  factType: string
  factStatus: string
  factLink: string
  previousProject: string
  nextProject: string
  projectPosition: (index: number, total: number) => string
  statusLabels: Record<ProjectStatus, string>
}
