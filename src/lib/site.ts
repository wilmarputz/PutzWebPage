export const siteConfig = {
  name: "Wilmar Putz",
  shortName: "PUTZ",
  description:
    "A personal archive of things made, tried, changed, and left unfinished.",
  url: "https://wilmarputz.com",
  locale: "en",
  ogImage: "/og.jpg",
  keywords: [
    "Wilmar Putz",
    "portfolio",
    "personal archive",
    "projects",
    "timeline",
    "web development",
    "pixel art",
  ],
  creator: "Wilmar Putz",
  socials: {
    linkedin: "https://www.linkedin.com/in/wilmar-putz",
    github: "https://github.com/wilmarputz",
    instagram: "https://www.instagram.com/ptz_dev/",
  },
} as const

export type SiteConfig = typeof siteConfig
