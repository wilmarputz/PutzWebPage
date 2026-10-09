"use client"

import type { CardNavItem } from "@/components/CardNav/CardNav"
import { SiteCardNav } from "@/components/CardNav/SiteCardNav"

const navItems: CardNavItem[] = [
  {
    label: "Story",
    bgColor: "#0A0A0A",
    textColor: "#F7F3EC",
    links: [
      { label: "Home", href: "/", ariaLabel: "Go to home" },
      { label: "Timeline", href: "/#timeline", ariaLabel: "Go to timeline" },
    ],
  },
  {
    label: "Projects",
    bgColor: "#242424",
    textColor: "#F7F3EC",
    links: [
      { label: "Index", href: "/projects", ariaLabel: "Projects index" },
      {
        label: "Selected",
        href: "/projects#selected-builds",
        ariaLabel: "Selected builds",
      },
    ],
  },
  {
    label: "Index",
    bgColor: "#4A4A4A",
    textColor: "#F7F3EC",
    links: [
      { label: "About", href: "/#about", ariaLabel: "About" },
      { label: "Contact", href: "/#contact", ariaLabel: "Contact" },
    ],
  },
]

export function ProjectsNav() {
  return <SiteCardNav items={navItems} />
}
