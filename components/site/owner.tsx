import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { OWNER } from "@/lib/owner"

export function Owner() {
  const hasBlurb = OWNER.blurb.length > 0

  return (
    <section className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link href="/journal" className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-4" />
          Back to journal
        </Link>

        <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[800/1045] overflow-hidden bg-ink/5 ring-1 ring-ink/10">
              <Image
                src={OWNER.photo}
                alt={OWNER.photoAlt}
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <p className="eyebrow text-ink-soft">People</p>
            <h1 className="mt-4 max-w-xl text-[clamp(1.05rem,2.4vw,1.5rem)] leading-snug font-medium tracking-[0.1em] text-balance text-ink uppercase">
              {OWNER.name ? (
                <>
                  {OWNER.name}, <span className="whitespace-nowrap">{OWNER.role}</span>
                </>
              ) : (
                "Get to know the owner"
              )}
            </h1>
            <div className="my-auto max-w-xl space-y-5 py-8 text-[1.0625rem] leading-relaxed text-ink-soft">
              {hasBlurb ? OWNER.blurb.map((p, i) => <p key={i}>{p}</p>) : <p>The owner&apos;s story is coming soon.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
