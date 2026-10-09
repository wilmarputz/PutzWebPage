"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

import type { CardNavItem } from "@/components/CardNav/CardNav"
import { SiteCardNav } from "@/components/CardNav/SiteCardNav"
import { ExploreGateway } from "@/components/explore/ExploreGateway"
import { Hero } from "@/components/hero/Hero"
import { NarrativeTimeline } from "@/components/timeline/NarrativeTimeline"
import TechText from "@/components/TechText/TechText"

type Phase = "welcome" | "gateway" | "site"

const navItems: CardNavItem[] = [
  {
    label: "Story",
    bgColor: "#0A0A0A",
    textColor: "#F7F3EC",
    links: [
      { label: "Timeline", href: "#timeline", ariaLabel: "Go to timeline" },
      { label: "Archive", href: "#archive-strip", ariaLabel: "Go to archive strip" },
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
      { label: "About", href: "#about", ariaLabel: "About" },
      { label: "Contact", href: "#contact", ariaLabel: "Contact" },
    ],
  },
]

const INPUT_GRACE_MS = 400

function lockScroll() {
  document.documentElement.style.overflow = "hidden"
  document.body.style.overflow = "hidden"
}

function unlockScroll() {
  document.documentElement.style.overflow = ""
  document.body.style.overflow = ""
}

export default function HomePage() {
  const [phase, setPhase] = useState<Phase>("welcome")
  const [progress, setProgress] = useState(0)

  const dismissedRef = useRef(false)
  const phaseRef = useRef<Phase>("welcome")
  const progressRef = useRef(0)
  const readyAtRef = useRef(0)
  const reducedMotionRef = useRef(false)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const startIntroRef = useRef<() => void>(() => {})

  const enterSite = useCallback((target: "top" | "timeline" = "top") => {
    phaseRef.current = "site"
    setPhase("site")
    unlockScroll()
    window.requestAnimationFrame(() => {
      if (target === "timeline") {
        document
          .getElementById("timeline")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
        return
      }
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
    })
  }, [])

  useEffect(() => {
    dismissedRef.current = false
    progressRef.current = 0
    setProgress(0)
    phaseRef.current = "welcome"
    setPhase("welcome")
    readyAtRef.current = performance.now() + INPUT_GRACE_MS
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    lockScroll()

    const canAcceptInput = () =>
      !dismissedRef.current && performance.now() >= readyAtRef.current

    const finishIntro = () => {
      if (dismissedRef.current) return
      dismissedRef.current = true
      progressRef.current = 1
      setProgress(1)
      phaseRef.current = "gateway"
      setPhase("gateway")
      window.scrollTo({ top: 0, left: 0, behavior: "auto" })
      lockScroll()
    }

    const setIntroProgress = (next: number) => {
      if (dismissedRef.current) return

      const clamped = Math.min(1, Math.max(0, next))
      progressRef.current = clamped
      setProgress(clamped)

      if (clamped >= 1) finishIntro()
    }

    const startIntro = () => {
      if (!canAcceptInput()) return

      tweenRef.current?.kill()

      if (reducedMotionRef.current) {
        setIntroProgress(1)
        return
      }

      const state = { value: progressRef.current }
      tweenRef.current = gsap.to(state, {
        value: 1,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => setIntroProgress(state.value),
        onComplete: () => setIntroProgress(1),
      })
    }

    startIntroRef.current = startIntro

    const onKeyDown = (event: KeyboardEvent) => {
      if (!canAcceptInput()) return
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault()
        startIntro()
      }
    }

    const shouldBlockScroll = () => phaseRef.current !== "site"

    const onWheel = (event: WheelEvent) => {
      if (shouldBlockScroll()) event.preventDefault()
    }

    const onTouchMove = (event: TouchEvent) => {
      if (shouldBlockScroll()) event.preventDefault()
    }

    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      dismissedRef.current = false
      progressRef.current = 0
      phaseRef.current = "welcome"
      setProgress(0)
      setPhase("welcome")
      readyAtRef.current = performance.now() + INPUT_GRACE_MS
      lockScroll()
    }

    const onScroll = () => {
      if (shouldBlockScroll() && (window.scrollY !== 0 || window.scrollX !== 0)) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" })
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("touchmove", onTouchMove, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pageshow", onPageShow)

    return () => {
      tweenRef.current?.kill()
      unlockScroll()
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pageshow", onPageShow)
    }
  }, [])

  useEffect(() => {
    if (phase === "site") unlockScroll()
    else lockScroll()
  }, [phase])

  const startVisible = progress < 0.2
  const showWelcome = phase === "welcome"
  const showGateway = phase === "gateway"
  const showSite = phase === "site"

  return (
    <div className="bg-orange text-black">
      {showWelcome ? (
        <section
          id="intro"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-orange"
          style={{
            opacity: 1 - progress,
            transition: progress > 0 ? "opacity 0.35s ease" : undefined,
            pointerEvents: progress >= 1 ? "none" : "auto",
          }}
          aria-label="Welcome"
          aria-hidden={progress >= 1}
        >
          <div className="relative h-[min(70vh,420px)] w-full max-w-5xl px-4">
            <TechText
              text="WELCOME TO MY WORLD"
              fontFamily='"Press Start 2P", monospace'
              fontWeight={400}
              fontSize={96}
              letterSpacing={-0.02}
              color="#0A0A0A"
              accentColor="#0A0A0A"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              strokeWidth={1.5}
              lineStyle="dashed"
              specks={10}
              selection
              labels={false}
              draggable
              sweep={!reducedMotionRef.current && progress < 0.15}
              speed={1}
            />
          </div>

          <button
            type="button"
            onClick={() => startIntroRef.current()}
            style={{ opacity: startVisible ? 1 : 0 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 border-2 border-black bg-black px-4 py-2 font-pixel text-[10px] uppercase tracking-wide text-off-white transition-[opacity,transform,background-color,color] duration-[var(--duration-fast)] hover:bg-transparent hover:text-black focus-visible:outline focus-visible:outline-[length:var(--border-strong)] focus-visible:outline-offset-2 focus-visible:outline-black disabled:pointer-events-none"
            disabled={progress > 0}
          >
            Start
          </button>
        </section>
      ) : null}

      {showGateway ? <ExploreGateway onEnterSite={enterSite} /> : null}

      {showSite ? (
        <section id="site" className="relative min-h-svh">
          <SiteCardNav items={navItems} />
          <Hero typingEnabled />
          <NarrativeTimeline />
        </section>
      ) : null}
    </div>
  )
}
