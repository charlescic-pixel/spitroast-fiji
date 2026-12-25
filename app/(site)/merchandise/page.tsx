import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { MERCH } from "@/lib/merchandise"

// Not in the menu bar and hidden from search engines: people only get here from a link you share.
export const metadata: Metadata = {
  title: "Merchandise",
  robots: { index: false, follow: false },
}

export default function MerchandisePage() {
  return (
    <section className="bg-bone font-[family-name:var(--font-journal)] uppercase">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <h1 className="mt-10 text-center text-[clamp(1.1rem,2.6vw,1.5rem)] font-medium tracking-[0.1em] text-ink uppercase">
          Spitroast merchandise
        </h1>
        <p className="mx-auto mt-4 max-w-6xl text-center text-[0.875rem] leading-relaxed text-ink-soft">
          Wear the spitroast. Ask us in the restaurant to pick up your order.
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-14">
          {MERCH.map((m) => (
            <li key={m.name} className="w-full max-w-md text-center sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                {m.image ? (
                  <Image
                    src={m.image}
                    alt={m.imageAlt ?? m.name}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[0.625rem] tracking-[0.22em] text-ink-soft">
                    Photo coming soon
                  </div>
                )}
              </div>
              <p className="mt-5 text-[0.8125rem] leading-relaxed font-medium tracking-[0.22em] text-[#111]">{m.name}</p>
              <p className="eyebrow mt-2 text-[0.625rem] font-normal text-ink">{m.price}</p>
              <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-soft">{m.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
