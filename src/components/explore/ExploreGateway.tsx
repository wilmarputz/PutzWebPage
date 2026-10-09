"use client"

import { useRouter } from "next/navigation"
import { useMemo } from "react"

import AccordionGallery, {
  type AccordionGalleryItem,
} from "@/components/AccordionGallery/AccordionGallery"
import { useContactDialog } from "@/components/contact/ContactDialog"

import "./ExploreGateway.css"

type ExploreGatewayProps = {
  onEnterSite: (target?: "top" | "timeline") => void
}

export function ExploreGateway({ onEnterSite }: ExploreGatewayProps) {
  const router = useRouter()
  const { openContact } = useContactDialog()

  const items = useMemo<AccordionGalleryItem[]>(
    () => [
      {
        image: "/images/gateway/projects.jpg",
        label: "Projects",
        alt: "Projects — pixel art desk with monitor and builds",
        onSelect: () => router.push("/projects"),
      },
      {
        image: "/images/gateway/about.jpg",
        label: "About",
        alt: "About — pixel art journey path and milestones",
        onSelect: () => onEnterSite("timeline"),
      },
      {
        image: "/images/gateway/contact.jpg",
        label: "Contact",
        alt: "Contact — pixel art mailbox console",
        onSelect: openContact,
      },
    ],
    [onEnterSite, openContact, router]
  )

  return (
    <section
      id="explore"
      className="explore-gateway"
      aria-labelledby="explore-title"
    >
      <div className="explore-gateway__inner">
        <h2 id="explore-title" className="explore-gateway__title">
          What do you want to know about me?
        </h2>
        <p className="explore-gateway__mobile-hint">
          Tap a card to expand, tap again to enter.
        </p>

        <div className="explore-gateway__gallery">
          <AccordionGallery
            items={items}
            defaultIndex={1}
            expandRatio={0.52}
            trigger="hover"
            height={460}
            gap={8}
            radius={0}
            accentColor="#FF7A1A"
            overlayColor="#0A0A0A"
            textColor="#F7F3EC"
            grayscale
            showLabels
            duration={0.65}
            ease="power3.out"
            parallax={0.45}
            tilt={6}
          />
        </div>

        <button
          type="button"
          className="explore-gateway__enter"
          onClick={() => onEnterSite("top")}
        >
          Go to website
        </button>
      </div>
    </section>
  )
}
