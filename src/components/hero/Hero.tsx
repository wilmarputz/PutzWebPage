"use client"

import Image from "next/image"

import TextType from "@/components/TextType/TextType"

import "./Hero.css"

type HeroProps = {
  /** Start the H1 typing only after the welcome intro is gone. */
  typingEnabled?: boolean
}

export function Hero({ typingEnabled = true }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero relative flex min-h-svh flex-col border-b-2 border-black"
      aria-label="Hero"
    >
      <div className="hero-grain pointer-events-none absolute inset-0 z-0" aria-hidden />

      <div className="relative z-10 grid min-h-svh flex-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.75fr)]">
        <div className="flex flex-col border-black lg:border-r-2">
          <div className="flex flex-1 flex-col justify-center page-gutter py-24 md:py-28 lg:pl-[12%] lg:pr-10">
            {typingEnabled ? (
              <TextType
                key="hero-title-typing"
                as="h1"
                text="A personal archive of things I made, tried and failed"
                className="hero-title max-w-[12ch] text-black uppercase"
                typingSpeed={48}
                variableSpeed={{ min: 32, max: 68 }}
                initialDelay={200}
                pauseDuration={1800}
                deletingSpeed={24}
                loop={false}
                showCursor
                cursorCharacter="|"
                cursorClassName="hero-title-cursor"
                cursorBlinkDuration={0.45}
                enabled
              />
            ) : (
              <h1 className="hero-title max-w-[12ch] text-black uppercase opacity-0" aria-hidden>
                A personal archive of things I made, tried and failed
              </h1>
            )}

            <a
              href="#timeline"
              className="mt-8 inline-flex w-fit items-center gap-2 font-sans text-base text-black transition-transform duration-[var(--duration-fast)] hover:translate-y-0.5 focus-visible:outline focus-visible:outline-[length:var(--border-strong)] focus-visible:outline-offset-2 focus-visible:outline-black md:mt-10 md:text-lg"
            >
              scroll to explore
              <span aria-hidden>↓</span>
            </a>
          </div>

          <div
            id="archive-strip"
            className="border-t-2 border-black bg-black text-off-white"
          >
            <div className="page-gutter flex items-center justify-between gap-4 py-4 md:py-5">
              <p className="font-pixel text-[10px] uppercase tracking-wide text-off-white md:text-[11px]">
                2024 / first experiments
              </p>
              <p className="font-sans text-sm text-muted-light">
                Still opening the archive.
              </p>
            </div>
          </div>
        </div>

        <aside className="relative flex min-h-[42vh] items-center justify-center border-t-2 border-black bg-orange lg:min-h-0 lg:border-t-0">
          <div className="hero-avatar-frame relative mx-auto aspect-square w-[min(78%,340px)] overflow-hidden bg-orange md:w-[min(70%,380px)]">
            <Image
              src="/avatar/putz-avatar.png"
              alt="Pixel-art portrait of Wilmar Putz"
              fill
              priority
              sizes="(max-width: 1024px) 70vw, 380px"
              className="object-cover"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
        </aside>
      </div>
    </section>
  )
}
