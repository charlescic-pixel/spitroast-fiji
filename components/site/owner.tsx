import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { OWNER } from "@/lib/owner"

export function Owner() {
  const hasBlurb = OWNER.blurb.length > 0

  return (
    <section className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[800/1053] overflow-hidden rounded-[2rem] bg-ink/5 ring-1 ring-ink/10">
              <Image
                src={OWNER.photo}
                alt={OWNER.photoAlt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="eyebrow text-ink-soft">Get to know the owner</p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.98] tracking-[-0.02em] text-balance">
              {OWNER.name || "Meet the owner"}
            </h1>
            {OWNER.name && OWNER.role ? <p className="mt-3 text-lg text-ink-soft">{OWNER.role}</p> : null}

            <div className="mt-8 max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft">
              {hasBlurb ? OWNER.blurb.map((p, i) => <p key={i}>{p}</p>) : <p>The owner&apos;s story is coming soon.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
