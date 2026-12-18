"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

/**
 * Photos of past orders. To add one, put the image in public/images/ and add a line here:
 * the first photo shows biggest, the rest follow in order.
 */
const PHOTOS = [
  { src: "/images/gallery/pigs-on-spits.webp", alt: "Three whole pigs turning on spits over glowing coals" },
  { src: "/images/gallery/pig-fruit-platter.webp", alt: "A whole roast pig on a banana-leaf platter with watermelon, pineapple, oranges and coconuts" },
  { src: "/images/gallery/pig-banana-leaf.webp", alt: "A whole roast pig on banana leaves with a red apple in its mouth" },
  { src: "/images/gallery/crackling-tray-limes.webp", alt: "A foil tray of golden crackling pork with limes, chillies and dipping sauces" },
  { src: "/images/gallery/sliced-crackling.webp", alt: "A side of roast pork with crackling cut into thin golden slices" },
  { src: "/images/gallery/foil-tray-carved.webp", alt: "A foil tray of carved roast pork and a rib, with salad, orange and sauces" },
  { src: "/images/hero/slide-1.webp", alt: "A whole spit-roasted pig on palm leaves, with sliced watermelon and pineapple" },
  { src: "/images/gallery/glossy-pig-outdoors.webp", alt: "A glossy whole roast pig resting on banana leaves outdoors" },
  { src: "/images/gallery/crackling-rolls.webp", alt: "Two rolled pork roasts with deep golden crackling" },
  { src: "/images/gallery/heat-lamp-pigs.webp", alt: "Whole roast pigs on a carving table under heat lamps" },
  { src: "/images/hero/slide-3.webp", alt: "Takeaway boxes of carved roast pork with crackling, slaw, lime and chilli" },
  { src: "/images/hero/slide-4.webp", alt: "Carved spit-roast pork with golden crackling and fresh slaw in a takeaway box" },
  { src: "/images/hero/slide-2.webp", alt: "A whole roast pig with crisp golden skin on a platter of tropical fruit" },
  { src: "/images/hero/slide-5.webp", alt: "Glazed roast pork ribs with spring onion and a chilli" },
  { src: "/images/hero/slide-6.webp", alt: "Roast pork with crackling, a fresh carrot salad and a lime half" },
]

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const photo = open === null ? null : PHOTOS[open]

  return (
    <section className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <p className="eyebrow mt-8 text-ink-soft">Previous orders</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.98] tracking-[-0.02em]">
          Our past orders
        </h1>
        <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
          A look at some of what we&apos;ve cooked, from takeaway boxes to whole roast pigs for the big occasions.
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[15rem] md:grid-cols-3 lg:auto-rows-[20rem]">
          {PHOTOS.map((p, i) => (
            <li key={p.src} className={i === 0 ? "col-span-2 md:col-span-2 md:row-span-2" : undefined}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View larger: ${p.alt}`}
                className="group relative block aspect-square size-full overflow-hidden rounded-3xl bg-ink/5 ring-1 ring-ink/10 focus-visible:ring-2 focus-visible:ring-ink md:aspect-auto"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 66vw, 92vw" : "(min-width: 768px) 33vw, 46vw"}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        {photo ? (
          <DialogContent className="max-w-[min(64rem,calc(100%-1.5rem))] gap-0 overflow-hidden rounded-3xl border-0 bg-ink p-0">
            <DialogTitle className="sr-only">Past order photo</DialogTitle>
            <DialogDescription className="sr-only">{photo.alt}</DialogDescription>
            <div className="relative h-[min(80svh,52rem)] w-full">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 64rem, 96vw" className="object-contain" />
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  )
}
