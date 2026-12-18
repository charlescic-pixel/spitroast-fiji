import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { JOURNAL } from "@/lib/journal"

export const metadata: Metadata = { title: "Journal" }

export default function JournalPage() {
  return (
    <section className="bg-bone font-[family-name:var(--font-journal)]">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <h1 className="mt-10 text-center text-[clamp(1.1rem,2.6vw,1.5rem)] font-medium tracking-[0.1em] text-ink uppercase">
          Welcome to our journal
        </h1>
        <p className="mx-auto mt-4 max-w-6xl text-center text-[0.875rem] leading-relaxed text-ink-soft">
          The Spitroast Journal is an ad-hoc collection of things we’re eating, drinking, cooking or listening to.
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-14">
          {JOURNAL.map((e) => (
            <li key={e.href} className="w-full max-w-md text-center sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
              <Link href={e.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                  <Image
                    src={e.image}
                    alt={e.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mt-5 text-ink-soft">{e.date}</p>
                <h2 className="mt-2 text-base leading-snug font-medium tracking-[0.1em] text-ink uppercase">
                  {e.title}
                </h2>
                <p className="mt-3 truncate text-[0.8125rem] leading-relaxed text-ink-soft">{e.blurb}</p>
                <span className="mt-4 inline-block text-sm font-medium text-ink underline underline-offset-4">
                  Read more
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
