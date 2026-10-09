import type { Project, ProjectLocale } from "@/types/project"

type ProjectImageGalleryProps = {
  project: Project
  locale: ProjectLocale
  heading: string
}

export function ProjectImageGallery({
  project,
  locale,
  heading,
}: ProjectImageGalleryProps) {
  const images = project.images.filter((image) => image.kind !== "placeholder")
  if (images.length === 0) return null

  return (
    <section className="project-detail-section">
      <h2 className="project-detail-heading">{heading}</h2>
      <div
        className={`project-gallery ${images.length === 1 ? "project-gallery--single" : ""}`}
      >
        {images.map((image) => (
          <figure key={image.src} className="project-gallery-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt[locale]}
              className="project-gallery-image"
              loading="lazy"
            />
            {image.caption ? (
              <figcaption>{image.caption[locale]}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  )
}
