"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"

import "./CardNav.css"

export type CardNavLink = {
  label: string
  href?: string
  ariaLabel?: string
  onClick?: () => void
}

export type CardNavItem = {
  label: string
  bgColor: string
  textColor: string
  links: CardNavLink[]
}

export type CardNavProps = {
  logo?: string
  logoAlt?: string
  logoText?: string
  items: CardNavItem[]
  className?: string
  ease?: string
  baseColor?: string
  menuColor?: string
  buttonBgColor?: string
  buttonTextColor?: string
  ctaLabel?: string
  ctaHref?: string
  onCtaClick?: () => void
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12L12 4M12 4H6.5M12 4V9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  )
}

export default function CardNav({
  logo,
  logoAlt = "Logo",
  logoText = "PUTZ",
  items,
  className = "",
  ease = "power3.out",
  baseColor = "#F7F3EC",
  menuColor = "#0A0A0A",
  buttonBgColor = "#0A0A0A",
  buttonTextColor = "#F7F3EC",
  ctaLabel = "CONTACT",
  ctaHref = "#contact",
  onCtaClick,
}: CardNavProps) {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  const calculateHeight = () => {
    const navEl = navRef.current
    if (!navEl) return 260

    const isMobile = window.matchMedia("(max-width: 768px)").matches
    if (isMobile) {
      const contentEl = navEl.querySelector<HTMLElement>(".card-nav-content")
      if (contentEl) {
        const wasVisible = contentEl.style.visibility
        const wasPointerEvents = contentEl.style.pointerEvents
        const wasPosition = contentEl.style.position
        const wasHeight = contentEl.style.height

        contentEl.style.visibility = "visible"
        contentEl.style.pointerEvents = "auto"
        contentEl.style.position = "static"
        contentEl.style.height = "auto"

        contentEl.offsetHeight

        const topBar = 60
        const padding = 16
        const contentHeight = contentEl.scrollHeight

        contentEl.style.visibility = wasVisible
        contentEl.style.pointerEvents = wasPointerEvents
        contentEl.style.position = wasPosition
        contentEl.style.height = wasHeight

        return topBar + contentHeight + padding
      }
    }
    return 260
  }

  const createTimeline = () => {
    const navEl = navRef.current
    if (!navEl) return null

    gsap.set(navEl, { height: 60, overflow: "hidden" })
    gsap.set(cardsRef.current, { y: 24, opacity: 0 })

    const tl = gsap.timeline({ paused: true })

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.48,
      ease,
    })

    tl.to(
      cardsRef.current,
      { y: 0, opacity: 1, duration: 0.35, ease, stagger: 0.06 },
      "-=0.18"
    )

    return tl
  }

  useLayoutEffect(() => {
    const tl = createTimeline()
    tlRef.current = tl

    return () => {
      tl?.kill()
      tlRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ease, items])

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return

      if (isExpanded) {
        const newHeight = calculateHeight()
        gsap.set(navRef.current, { height: newHeight })

        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) {
          newTl.progress(1)
          tlRef.current = newTl
        }
      } else {
        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) {
          tlRef.current = newTl
        }
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded])

  const toggleMenu = () => {
    const tl = tlRef.current
    const navEl = navRef.current
    if (!tl || !navEl) return

    if (!isExpanded) {
      setIsHamburgerOpen(true)
      setIsExpanded(true)
      tl.play(0)
      return
    }

    // Custom close: hide cards first, then collapse height.
    // Reversing height+opacity together causes the smear / stripe artifact.
    setIsHamburgerOpen(false)
    tl.pause()

    const content = navEl.querySelector<HTMLElement>(".card-nav-content")

    gsap
      .timeline({
        onComplete: () => {
          setIsExpanded(false)
          tl.pause(0)
          gsap.set(navEl, { height: 60 })
          gsap.set(cardsRef.current, { y: 24, opacity: 0 })
          if (content) {
            gsap.set(content, { clearProps: "visibility,pointerEvents,opacity" })
          }
        },
      })
      .to(cardsRef.current, {
        opacity: 0,
        y: 12,
        duration: 0.14,
        ease: "power1.in",
        stagger: 0.02,
      })
      .add(() => {
        if (content) {
          content.style.visibility = "hidden"
          content.style.pointerEvents = "none"
        }
      })
      .to(navEl, {
        height: 60,
        duration: 0.36,
        ease: "power2.inOut",
      })
  }

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    cardsRef.current[i] = el
  }

  return (
    <div className={`card-nav-container ${className}`.trim()}>
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""}`}
        style={{ backgroundColor: baseColor }}
        aria-label="Primary"
      >
        <div className="card-nav-top">
          <div
            className={`hamburger-menu ${isHamburgerOpen ? "open" : ""}`}
            onClick={toggleMenu}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                toggleMenu()
              }
            }}
            role="button"
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            aria-expanded={isExpanded}
            tabIndex={0}
            style={{ color: menuColor }}
          >
            <div className="hamburger-line" />
            <div className="hamburger-line" />
          </div>

          <div className="logo-container">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt={logoAlt} className="logo" />
            ) : (
              <span className="logo-text">{logoText}</span>
            )}
          </div>

          {onCtaClick ? (
            <button
              type="button"
              className="card-nav-cta-button"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              onClick={onCtaClick}
            >
              {ctaLabel}
            </button>
          ) : (
            <a
              href={ctaHref}
              className="card-nav-cta-button"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            >
              {ctaLabel}
            </a>
          )}
        </div>

        <div className="card-nav-content" aria-hidden={!isExpanded}>
          {(items || []).slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <div className="nav-card-label">{item.label}</div>
              <div className="nav-card-links">
                {item.links?.map((lnk, i) => {
                  const isButton = typeof lnk.onClick === "function"
                  const sharedProps = {
                    className: "nav-card-link",
                    "aria-label": lnk.ariaLabel ?? lnk.label,
                  }

                  if (isButton) {
                    return (
                      <button
                        key={`${lnk.label}-${i}`}
                        type="button"
                        {...sharedProps}
                        onClick={lnk.onClick}
                      >
                        <ArrowUpRightIcon className="nav-card-link-icon" />
                        {lnk.label}
                      </button>
                    )
                  }

                  return (
                    <a
                      key={`${lnk.label}-${i}`}
                      {...sharedProps}
                      href={lnk.href ?? "#"}
                    >
                      <ArrowUpRightIcon className="nav-card-link-icon" />
                      {lnk.label}
                    </a>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}
