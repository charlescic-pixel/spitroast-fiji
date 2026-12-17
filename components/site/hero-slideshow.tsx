"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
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
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos of our food"
    >
      <div className="relative ml-[4%] aspect-[4/5] w-[96%] sm:aspect-square lg:ml-[6%] lg:w-[min(94%,44rem)]">
        <div aria-hidden className="absolute inset-0 translate-x-[3.5%] translate-y-[3%] rounded-[2.5rem] bg-brand" />
        <div className="relative size-full overflow-hidden rounded-[2.5rem] bg-ink shadow-xl ring-1 ring-ink/10">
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

        <div className="absolute inset-x-0 bottom-3 flex justify-center">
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
