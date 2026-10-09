"use client"

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"

import {
  getTimelineTranslation,
  timelineEntries,
  timelineUiCopy,
} from "@/lib/timeline-data"
import type { TimelineLocale } from "@/types/timeline"

import "./NarrativeTimeline.css"

const LOCALES: TimelineLocale[] = ["en", "pt", "de"]

const MOBILE_MQ = "(max-width: 768px)"

export function NarrativeTimeline() {
  const sectionId = useId()
  const trackRef = useRef<HTMLDivElement | null>(null)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [locale, setLocale] = useState<TimelineLocale>("en")
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [visited, setVisited] = useState<Set<string>>(() => new Set([timelineEntries[0]?.id]))

  const ui = timelineUiCopy[locale]
  const entries = useMemo(
    () => [...timelineEntries].sort((a, b) => a.order - b.order),
    []
  )
  const expandedIndex = isMobile ? mobileOpenIndex : hoveredIndex ?? activeIndex
  const activeEntry = entries[activeIndex]
  const activeCopy = activeEntry
    ? getTimelineTranslation(activeEntry, locale)
    : null

  useEffect(() => {
    const media = window.matchMedia(MOBILE_MQ)
    const sync = () => {
      const matches = media.matches
      setIsMobile(matches)
      if (!matches) setMobileOpenIndex(null)
    }
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  const clearHoverTimeout = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }, [])

  const previewPanel = useCallback(
    (index: number | null, delay = 90) => {
      if (window.matchMedia(MOBILE_MQ).matches) return
      clearHoverTimeout()
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredIndex(index)
      }, delay)
    },
    [clearHoverTimeout]
  )

  useEffect(() => () => clearHoverTimeout(), [clearHoverTimeout])

  const markVisited = useCallback((id: string) => {
    setVisited((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const goTo = useCallback(
    (index: number, options?: { toggleMobile?: boolean }) => {
      const next = Math.max(0, Math.min(entries.length - 1, index))
      const mobile = window.matchMedia(MOBILE_MQ).matches
      clearHoverTimeout()
      setHoveredIndex(null)
      setActiveIndex(next)
      markVisited(entries[next].id)

      if (mobile) {
        setMobileOpenIndex((prev) => {
          if (options?.toggleMobile && prev === next) return null
          return next
        })
        return
      }

      const track = trackRef.current
      const panel = track?.querySelector<HTMLElement>(
        `[data-timeline-index="${next}"]`
      )
      if (track && panel) {
        const targetLeft =
          panel.offsetLeft - (track.clientWidth - panel.offsetWidth) / 2
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: "smooth",
        })
      }
    },
    [clearHoverTimeout, entries, markVisited]
  )

  const goPrev = () => goTo(activeIndex - 1)
  const goNext = () => goTo(activeIndex + 1)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest("input, textarea, select, [contenteditable=true]")) {
        return
      }

      if (event.key === "ArrowRight") {
        event.preventDefault()
        goTo(activeIndex + 1)
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        goTo(activeIndex - 1)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [activeIndex, goTo])

  useEffect(() => {
    if (!activeEntry) return
    const hash = `#timeline-${activeEntry.id}`
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash)
    }
  }, [activeEntry])

  useEffect(() => {
    const raw = window.location.hash.replace("#timeline-", "")
    if (!raw) return
    const index = entries.findIndex((entry) => entry.id === raw)
    if (index >= 0) goTo(index)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      id="timeline"
      className="narrative-timeline border-b-2 border-black bg-black text-off-white"
      aria-labelledby={`${sectionId}-title`}
    >
      <div className="page-gutter flex flex-col gap-4 border-b-2 border-off-white/20 py-6 md:flex-row md:items-end md:justify-between md:py-8">
        <div>
          <p className="font-pixel text-[10px] uppercase tracking-wide text-muted-light">
            {ui.sectionLabel}
          </p>
          <h2
            id={`${sectionId}-title`}
            className="mt-3 font-display text-sm uppercase tracking-wide md:text-base"
          >
            {ui.sectionTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="font-pixel text-[9px] uppercase tracking-wide text-muted-light">
            {ui.languageLabel}
            <select
              className="ml-2 border border-off-white bg-black px-2 py-1 font-sans text-xs text-off-white outline-none focus-visible:outline focus-visible:outline-[length:var(--border-strong)] focus-visible:outline-offset-2 focus-visible:outline-off-white"
              value={locale}
              onChange={(event) => setLocale(event.target.value as TimelineLocale)}
              aria-label={ui.languageLabel}
            >
              {LOCALES.map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <div className="flex gap-2">
            <button
              type="button"
              className="timeline-control"
              onClick={goPrev}
              disabled={activeIndex === 0}
            >
              ← {ui.previous}
            </button>
            <button
              type="button"
              className="timeline-control"
              onClick={goNext}
              disabled={activeIndex === entries.length - 1}
            >
              {ui.next} →
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {activeCopy && activeEntry
          ? ui.status(
              activeIndex + 1,
              entries.length,
              activeEntry.year,
              activeCopy.title
            )
          : null}
      </p>

      <div
        ref={trackRef}
        className="timeline-track"
        role="list"
        aria-label={ui.sectionTitle}
      >
        {entries.map((entry, index) => {
          const copy = getTimelineTranslation(entry, locale)
          const isActive = index === activeIndex
          const isHovered = !isMobile && hoveredIndex === index
          const isExpanded = expandedIndex === index
          const isVisited = visited.has(entry.id)

          return (
            <article
              key={entry.id}
              role="listitem"
              data-timeline-index={index}
              id={`timeline-${entry.id}`}
              className={[
                "timeline-panel",
                isActive ? "is-active" : "",
                isHovered ? "is-hovered" : "",
                isExpanded ? "is-expanded" : "",
                isMobile && isExpanded ? "is-mobile-open" : "",
                isVisited ? "is-visited" : "",
                entry.featured ? "is-featured" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              tabIndex={0}
              aria-current={isActive ? "true" : undefined}
              aria-expanded={isExpanded}
              aria-label={ui.status(
                index + 1,
                entries.length,
                entry.year,
                copy.title
              )}
              onMouseEnter={() => previewPanel(index, 130)}
              onMouseLeave={() => previewPanel(null, 240)}
              onFocus={() => {
                if (window.matchMedia(MOBILE_MQ).matches) return
                clearHoverTimeout()
                setHoveredIndex(null)
                setActiveIndex(index)
                markVisited(entry.id)
              }}
              onClick={() => goTo(index, { toggleMobile: true })}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  goTo(index, { toggleMobile: true })
                }
              }}
            >
              <div className="timeline-panel-rail" aria-hidden>
                <span className="timeline-year">{copy.period}</span>
                <span className="timeline-chapter-vertical">{copy.chapter}</span>
                <span className="timeline-mobile-toggle">
                  {isExpanded ? "−" : "+"}
                </span>
              </div>

              <div className="timeline-panel-body">
                <div className="timeline-image-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={entry.image}
                    alt={copy.alt}
                    className="h-full w-full object-cover"
                    style={{ imageRendering: "pixelated" }}
                  />
                </div>

                <div className="timeline-copy">
                  <p className="timeline-chapter">{copy.chapter}</p>
                  <h3 className="timeline-title">{copy.title}</h3>
                  <p className="timeline-body">{copy.body}</p>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="page-gutter border-t-2 border-off-white/20 py-4">
        <div
          className="timeline-progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={entries.length}
          aria-valuenow={activeIndex + 1}
          aria-label={ui.sectionTitle}
        >
          <div
            className="timeline-progress-fill"
            style={{
              width: `${((activeIndex + 1) / entries.length) * 100}%`,
            }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {entries.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              className={`timeline-dot ${index === activeIndex ? "is-active" : ""} ${visited.has(entry.id) ? "is-visited" : ""}`}
              onClick={() => goTo(index)}
              aria-label={getTimelineTranslation(entry, locale).period}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
