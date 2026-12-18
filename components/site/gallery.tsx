"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PHOTOS } from "@/lib/photos"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const photo = open === null ? null : PHOTOS[open]

  return (
    <section className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 md:pt-32 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <h1 className="mt-8 text-center font-[family-name:var(--font-journal)] text-[clamp(1.1rem,2.6vw,1.5rem)] font-medium tracking-[0.1em] text-ink uppercase">
          Our past orders
        </h1>
        <p className="mx-auto mt-4 max-w-6xl text-center font-[family-name:var(--font-journal)] text-[0.875rem] leading-relaxed text-ink-soft uppercase">
          A look at some of what we&apos;ve cooked, from takeaway boxes to whole roast pigs for the big occasions.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-4 gap-3 px-4 pb-20 sm:px-8 lg:px-12 md:pb-28">
        {PHOTOS.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View larger: ${p.alt}`}
              className="group relative block aspect-[9/8] size-full overflow-hidden bg-ink/5 ring-1 ring-ink/10 focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="25vw"
                unoptimized
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        {photo ? (
          <DialogContent className="max-w-[min(64rem,calc(100%-1.5rem))] gap-0 overflow-hidden rounded-none border-0 bg-ink p-0">
            <DialogTitle className="sr-only">Past order photo</DialogTitle>
            <DialogDescription className="sr-only">{photo.alt}</DialogDescription>
            <div className="relative h-[min(80svh,52rem)] w-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 64rem, 96vw"
                unoptimized
                className="object-contain"
              />
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  )
}
