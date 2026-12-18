import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { OWNER } from "@/lib/owner"

export function Owner() {
  const hasBlurb = OWNER.blurb.length > 0
  const hasQa = OWNER.qa.length > 0

  return (
    <section className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-4 pt-28 pb-20 sm:px-8 md:pt-32 md:pb-28 lg:px-12">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          Back to journal
        </Link>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center text-center">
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

          <div className="relative mt-10 aspect-[800/1045] w-full max-w-md overflow-hidden bg-ink/5 ring-1 ring-ink/10">
            <Image
              src={OWNER.photo}
              alt={OWNER.photoAlt}
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 448px, 92vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 max-w-6xl space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft empty:hidden">
            {hasBlurb ? OWNER.blurb.map((p, i) => <p key={i}>{p}</p>) : null}
            {!hasBlurb && !hasQa ? <p>The owner&apos;s story is coming soon.</p> : null}
          </div>

          {hasQa ? (
            <dl className="mt-12 max-w-6xl space-y-9 font-[family-name:var(--font-journal)]">
              {OWNER.qa.map((item) => (
                <div key={item.q}>
                  <dt className="text-[0.9375rem] font-medium text-ink">{item.q}</dt>
                  <dd className="mt-3 space-y-2 text-[0.875rem] leading-relaxed text-ink-soft">
                    {item.a.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  )
}
