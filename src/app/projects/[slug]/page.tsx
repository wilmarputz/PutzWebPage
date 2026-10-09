import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProjectDetail } from "@/components/projects/ProjectDetail"
import {
  getProjectBySlug,
  getPublicProjects,
  getProjectTranslation,
} from "@/content/projects"
import { siteConfig } from "@/lib/site"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPublicProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project || !project.hasDetailPage) {
    return { title: "Project" }
  }

  const copy = getProjectTranslation(project, "en")
  const image = project.images[0]?.src ?? siteConfig.ogImage
  const url = `${siteConfig.url}/projects/${project.slug}`

  return {
    title: copy.title,
    description: copy.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${copy.title} · ${siteConfig.name}`,
      description: copy.shortDescription,
      url,
      images: [
        {
          url: image,
          alt: project.images[0]?.alt.en ?? copy.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.title} · ${siteConfig.name}`,
      description: copy.shortDescription,
      images: [image],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project || !project.hasDetailPage) {
    notFound()
  }

  return <ProjectDetail project={project} />
}
