"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

/** The photos in the homepage slideshow, in order. Add, remove or reorder them here. */
const SLIDES = [
  {
    src: "/images/hero/slide-1.webp",
    alt: "A whole spit-roasted pig on palm leaves, with sliced watermelon and pineapple",
  },
  {
    src: "/images/hero/slide-2.webp",
    alt: "A whole roast pig with crisp golden skin on a platter of tropical fruit",
  },
  {
    src: "/images/hero/slide-3.webp",
    alt: "Takeaway boxes of carved roast pork with crackling, slaw, lime and chilli",
  },
  {
    src: "/images/hero/slide-4.webp",
    alt: "Carved spit-roast pork with golden crackling and fresh slaw in a takeaway box",
  },
  {
    src: "/images/hero/slide-5.webp",
    alt: "Glazed roast pork ribs with spring onion and a chilli",
  },
  {
    src: "/images/hero/slide-6.webp",
    alt: "Roast pork with crackling, a fresh carrot salad and a lime half",
  },
]

const SECONDS_PER_SLIDE = 5

type Pose = {
  x: number
  scale: number
  opacity: number
  z: number
  brightness: number
  blur: number
}
/** Where a photo sits, by how many places it is from the front: 0 front, 1 and 2 peek out behind. */
const POSITIONS: Pose[] = [
  { x: 0, scale: 1, opacity: 1, z: 30, brightness: 1, blur: 0 },
  { x: 17, scale: 0.88, opacity: 1, z: 20, brightness: 0.9, blur: 4 },
  { x: 28, scale: 0.76, opacity: 1, z: 10, brightness: 0.82, blur: 8 },
]
/** Photos further back wait out of sight behind the last peeking circle. */
const HIDDEN: Pose = {
  x: 28,
  scale: 0.66,
  opacity: 0,
  z: 0,
  brightness: 0.8,
  blur: 10,
}
/** The photo that has just moved off the front slides away to the left and fades out. */
const LEAVING: Pose = {
  x: -8,
  scale: 0.94,
  opacity: 0,
  z: 5,
  brightness: 1,
  blur: 0,
}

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
      className="relative mx-auto w-full max-w-[40rem] lg:max-w-none"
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
      {/* The front photo is a large circle; the next two peek out smaller behind it. */}
      <div className="mx-auto w-full lg:w-[min(100%,56rem)]">
        <div className="relative aspect-[1/0.9] w-full">
          {SLIDES.map((s, i) => {
            const offset = (i - index + SLIDES.length) % SLIDES.length
            const pos = POSITIONS[offset] ?? (offset === SLIDES.length - 1 ? LEAVING : HIDDEN)
            return (
              <div
                key={s.src}
                aria-hidden={offset !== 0}
                onClick={offset === 1 || offset === 2 ? () => setIndex(i) : undefined}
                className={cn(
                  "absolute top-1/2 left-0 aspect-square w-[86%] overflow-hidden rounded-full bg-ink shadow-xl ring-1 ring-ink/10",
                  "transition-[transform,opacity,filter] duration-700 ease-in-out motion-reduce:transition-none",
                  (offset === 1 || offset === 2) && "cursor-pointer",
                )}
                style={{
                  transform: `translate(${pos.x}%, -50%) scale(${pos.scale})`,
                  opacity: pos.opacity,
                  zIndex: pos.z,
                  filter: `blur(${pos.blur}px) brightness(${pos.brightness})`,
                  pointerEvents: pos.opacity === 0 ? "none" : undefined,
                }}
              >
                <Image
                  src={s.src}
                  alt={offset === 0 ? s.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 48rem, 86vw"
                  priority={i === 0}
                  className="object-cover"
                />
              </div>
            )
          })}
        </div>

        {/* Controls sit below the photos, not over them. */}
        <div className="mt-2 flex w-[86%] items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="grid size-11 shrink-0 place-items-center rounded-full text-ink ring-1 ring-ink/25 transition hover:bg-ink hover:text-paper pointer-coarse:size-12"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-1">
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
                    "block h-2 rounded-full bg-ink transition-all",
                    i === index ? "w-6 opacity-90" : "w-2 opacity-30 group-hover:opacity-60",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="grid size-11 shrink-0 place-items-center rounded-full text-ink ring-1 ring-ink/25 transition hover:bg-ink hover:text-paper pointer-coarse:size-12"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
