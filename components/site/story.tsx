"use client"

import Image from "next/image"
import { useStore } from "@/components/providers/store-provider"

export function Story() {
  const { settings } = useStore()
  if (!settings.storyTitle && !settings.storyBody) return null
  const paragraphs = settings.storyBody.split(/\n{2,}/).filter(Boolean)

  return (
    <section id="story" className="scroll-mt-16 bg-[#121110] text-moss-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-12">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/story/team-carving-2.webp"
              alt="Two of our team carving a whole roast pig at an event, with sauces lined up on the table"
              fill
              unoptimized
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="order-1 flex flex-col justify-center lg:order-2">
          <p className="eyebrow text-moss-ink/60">Our story</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.98] tracking-[-0.02em] text-balance">
            {settings.storyTitle}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 font-[family-name:var(--font-journal)] text-[0.9375rem] leading-relaxed text-moss-ink/80">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
