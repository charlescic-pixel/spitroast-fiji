"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

/** The photos in the homepage slideshow, in order. Add, remove or reorder them here. */
const SLIDES = [
  { src: "/images/hero/slide-1.webp", alt: "A whole spit-roasted pig on palm leaves, with sliced watermelon and pineapple" },
  { src: "/images/hero/slide-2.webp", alt: "A whole roast pig with crisp golden skin on a platter of tropical fruit" },
  { src: "/images/hero/slide-3.webp", alt: "Takeaway boxes of carved roast pork with crackling, slaw, lime and chilli" },
  { src: "/images/hero/slide-4.webp", alt: "Carved spit-roast pork with golden crackling and fresh slaw in a takeaway box" },
  { src: "/images/hero/slide-5.webp", alt: "Glazed roast pork ribs with spring onion and a chilli" },
  { src: "/images/hero/slide-6.webp", alt: "Roast pork with crackling, a fresh carrot salad and a lime half" },
]

const SECONDS_PER_SLIDE = 5

export function HeroSlideshow() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const go = (delta: number) => setIndex((i) => (i + delta + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  // Moves on by itself, but never while hovered or focused, and not at all for
  // people who have asked their device for less motion.
  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), SECONDS_PER_SLIDE * 1000)
    return () => clearTimeout(timer)
  }, [index, paused, reducedMotion])

  return (
    <div
      className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1)
        if (e.key === "ArrowRight") go(1)
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const dx = e.changedTouches[0].clientX - touchStartX.current
        touchStartX.current = null
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
      }}
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos of our food"
    >
      <div className="relative ml-[6%] aspect-square w-[90%] sm:ml-[10%] sm:w-[86%] lg:ml-[6%] lg:w-[min(92%,44rem)]">
        <div aria-hidden className="absolute inset-[-3%] translate-x-[4%] translate-y-[2%] rounded-full bg-brand" />
        <div className="relative size-full overflow-hidden rounded-full bg-ink shadow-xl ring-1 ring-ink/10">
          {SLIDES.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1024px) 44rem, 90vw"
              priority={i === 0}
              aria-hidden={i !== index}
              className={cn(
                "object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none",
                i === index ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="absolute top-1/2 left-[1%] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-md ring-1 ring-ink/10 backdrop-blur transition hover:bg-paper pointer-coarse:size-12 sm:size-12"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="absolute top-1/2 right-[1%] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-md ring-1 ring-ink/10 backdrop-blur transition hover:bg-paper pointer-coarse:size-12 sm:size-12"
        >
          <ChevronRight className="size-5" />
        </button>

        <div className="absolute inset-x-0 bottom-[6%] flex justify-center">
          <div className="flex items-center gap-1 rounded-full bg-ink/55 px-2 py-1 backdrop-blur">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${SLIDES.length}`}
                aria-current={i === index ? "true" : undefined}
                className="group grid size-6 place-items-center rounded-full pointer-coarse:size-9"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full bg-paper transition-all",
                    i === index ? "w-6 opacity-100" : "w-2 opacity-55 group-hover:opacity-90",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
