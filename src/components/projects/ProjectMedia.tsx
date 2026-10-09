"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import type { ProjectImage, ProjectLocale } from "@/types/project"

type ProjectMediaContextValue = {
  visible: ProjectImage[]
  locale: ProjectLocale
  openImageLabel: string
  openAt: (index: number) => void
}

const ProjectMediaContext = createContext<ProjectMediaContextValue | null>(null)

function useProjectMediaContext() {
  const context = useContext(ProjectMediaContext)
  if (!context) {
    throw new Error("Project media components must be used within ProjectMediaProvider")
  }
  return context
}

type ProviderProps = {
  images: ProjectImage[]
  locale: ProjectLocale
  closeLabel: string
  previousLabel: string
  nextLabel: string
  openImageLabel: string
  children: ReactNode
}

export function ProjectMediaProvider({
  images,
  locale,
  closeLabel,
  previousLabel,
  nextLabel,
  openImageLabel,
  children,
}: ProviderProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const visible = useMemo(
    () => images.filter((image) => image.kind !== "placeholder"),
    [images]
  )

  const openAt = useCallback((index: number) => {
    setOpenIndex(index)
  }, [])

  useEffect(() => {
    if (openIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpenIndex(null)
      }
      if (event.key === "ArrowLeft" && openIndex > 0) {
        event.preventDefault()
        setOpenIndex(openIndex - 1)
      }
      if (event.key === "ArrowRight" && openIndex < visible.length - 1) {
        event.preventDefault()
        setOpenIndex(openIndex + 1)
      }
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [openIndex, visible.length])

  const current = openIndex !== null ? visible[openIndex] : null

  return (
    <ProjectMediaContext.Provider
      value={{ visible, locale, openImageLabel, openAt }}
    >
      {children}

      {current && openIndex !== null ? (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt[locale]}
        >
          <button
            type="button"
            className="project-lightbox__backdrop"
            aria-label={closeLabel}
            onClick={() => setOpenIndex(null)}
          />

          <div className="project-lightbox__panel">
            <div className="project-lightbox__toolbar">
              <p className="project-lightbox__caption">{current.alt[locale]}</p>
              <button
                type="button"
                className="project-lightbox__close"
                onClick={() => setOpenIndex(null)}
              >
                {closeLabel}
              </button>
            </div>

            <div className="project-lightbox__stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt[locale]}
                className="project-lightbox__image"
              />
            </div>

            {visible.length > 1 ? (
              <div className="project-lightbox__nav">
                <button
                  type="button"
                  className="project-lightbox__nav-btn"
                  disabled={openIndex <= 0}
                  onClick={() => setOpenIndex(Math.max(0, openIndex - 1))}
                >
                  ← {previousLabel}
                </button>
                <span className="project-lightbox__count">
                  {openIndex + 1} / {visible.length}
                </span>
                <button
                  type="button"
                  className="project-lightbox__nav-btn"
                  disabled={openIndex >= visible.length - 1}
                  onClick={() =>
                    setOpenIndex(Math.min(visible.length - 1, openIndex + 1))
                  }
                >
                  {nextLabel} →
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </ProjectMediaContext.Provider>
  )
}

export function ProjectHeroImage() {
  const { visible, locale, openImageLabel, openAt } = useProjectMediaContext()
  const hero = visible[0]
  if (!hero) return null

  return (
    <button
      type="button"
      className="project-detail-hero project-media-trigger"
      onClick={() => openAt(0)}
      aria-label={`${openImageLabel}: ${hero.alt[locale]}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hero.src}
        alt={hero.alt[locale]}
        className="project-detail-hero-image"
      />
    </button>
  )
}

type ProjectGalleryProps = {
  heading: string
}

export function ProjectGallery({ heading }: ProjectGalleryProps) {
  const { visible, locale, openImageLabel, openAt } = useProjectMediaContext()
  const gallery = visible.slice(1)
  if (gallery.length === 0) return null

  return (
    <section className="project-detail-section">
      <h2 className="project-detail-heading">{heading}</h2>
      <div
        className={`project-gallery ${gallery.length === 1 ? "project-gallery--single" : ""}`}
      >
        {gallery.map((image, index) => {
          const absoluteIndex = index + 1
          return (
            <figure key={image.src} className="project-gallery-item">
              <button
                type="button"
                className="project-media-trigger project-gallery-trigger"
                onClick={() => openAt(absoluteIndex)}
                aria-label={`${openImageLabel}: ${image.alt[locale]}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt[locale]}
                  className="project-gallery-image"
                  loading="lazy"
                />
              </button>
              {image.caption ? (
                <figcaption>{image.caption[locale]}</figcaption>
              ) : null}
            </figure>
          )
        })}
      </div>
    </section>
  )
}
