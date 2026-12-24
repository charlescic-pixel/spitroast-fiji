"use client"

import { ArrowUpRight } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { HeroSlideshow } from "./hero-slideshow"
import { OpenStatus } from "./open-status"

export function Hero() {
  const { settings } = useStore()

  const fulfillment = [settings.pickupEnabled && "pickup", settings.deliveryEnabled && "delivery"].filter(Boolean)

  return (
    <section className="grain relative overflow-hidden pt-16 sm:pt-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 pt-10 pb-6 sm:px-8 md:pt-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:px-12 lg:pt-6 lg:pb-16">
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow text-ink-soft">
            {settings.tagline}
            {settings.city ? ` · ${settings.city}` : ""}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,11vw,4.25rem)] leading-[0.94] font-[400] tracking-[-0.025em] text-balance text-ink md:text-[clamp(3.5rem,6.6vw,6.5rem)]">
            {settings.heroTitle}
          </h1>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
            {settings.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-paper transition hover:bg-ink/85"
            >
              {settings.orderingEnabled ? "Start an order" : "See the menu"}
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="eyebrow text-ink-soft">Today</dt>
              <dd className="mt-1.5">
                <OpenStatus />
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-soft">Find us</dt>
              <dd className="mt-1.5 font-medium">{settings.addressLine}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-soft">Order</dt>
              <dd className="mt-1.5 font-medium capitalize">
                {settings.orderingEnabled && fulfillment.length ? fulfillment.join(" & ") : "Paused online"}
              </dd>
            </div>
          </dl>
        </div>

        <HeroSlideshow />
      </div>
    </section>
  )
}
