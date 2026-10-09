export type TimelineType =
  | "migration"
  | "work"
  | "education"
  | "project"
  | "startup"
  | "experiment"
  | "personal"
  | "transition"

export type TimelineLocale = "en" | "pt" | "de"

export type TimelineTranslation = {
  period: string
  chapter: string
  title: string
  body: string
  shortLabel?: string
  alt: string
}

export type TimelineEntry = {
  id: string
  year: string
  order: number
  type: TimelineType
  image: string
  featured?: boolean
  translations: Record<TimelineLocale, TimelineTranslation>
}

export type TimelineUiCopy = {
  sectionLabel: string
  sectionTitle: string
  previous: string
  next: string
  status: (index: number, total: number, year: string, title: string) => string
  languageLabel: string
}
