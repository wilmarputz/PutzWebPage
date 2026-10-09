import type { Metadata } from "next"

import { ProjectsIndex } from "@/components/projects/ProjectsIndex"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A personal archive of things built, tested, delivered and sometimes left behind.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects · ${siteConfig.name}`,
    description:
      "A personal archive of things built, tested, delivered and sometimes left behind.",
    url: `${siteConfig.url}/projects`,
    images: [
      {
        url: siteConfig.ogImage,
        alt: `${siteConfig.name} — projects archive`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects · ${siteConfig.name}`,
    description:
      "A personal archive of things built, tested, delivered and sometimes left behind.",
    images: [siteConfig.ogImage],
  },
}

export default function ProjectsPage() {
  return <ProjectsIndex />
}
