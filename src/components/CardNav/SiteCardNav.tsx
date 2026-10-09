"use client"

import { useMemo } from "react"

import CardNav from "@/components/CardNav/CardNav"
import type { CardNavItem } from "@/components/CardNav/CardNav"
import { useContactDialog } from "@/components/contact/ContactDialog"

type SiteCardNavProps = {
  items: CardNavItem[]
}

export function SiteCardNav({ items }: SiteCardNavProps) {
  const { openContact } = useContactDialog()

  const navItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        links: item.links.map((link) => {
          const href = link.href ?? ""
          const isContact =
            href === "#contact" ||
            href === "/#contact" ||
            link.label.toLowerCase() === "contact"

          if (!isContact) return link

          return {
            ...link,
            href: undefined,
            onClick: () => {
              openContact()
            },
          }
        }),
      })),
    [items, openContact]
  )

  return (
    <CardNav
      logoText="PUTZ"
      items={navItems}
      baseColor="#F7F3EC"
      menuColor="#0A0A0A"
      buttonBgColor="#0A0A0A"
      buttonTextColor="#F7F3EC"
      ctaLabel="CONTACT"
      onCtaClick={openContact}
      ease="power3.out"
    />
  )
}
