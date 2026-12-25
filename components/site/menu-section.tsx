"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Plus } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { useCart } from "@/components/providers/cart-provider"
import { useDishDialog } from "@/components/providers/dish-dialog-provider"
import { formatPrice } from "@/lib/money"
import { DIETARY_LABELS } from "@/lib/labels"
import type { Dish } from "@/lib/types"
import { DishImage } from "./dish-image"
import { cn } from "@/lib/utils"

export function MenuSection() {
  const { categories, dishes, settings } = useStore()
  const [active, setActive] = useState<string | null>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

  const groups = useMemo(() => {
    const out = categories
      .map((c) => ({ id: c.id, name: c.name, note: c.note, dishes: dishes.filter((d) => d.categoryId === c.id) }))
      .filter((g) => g.dishes.length)
    const known = new Set(categories.map((c) => c.id))
    const loose = dishes.filter((d) => !d.categoryId || !known.has(d.categoryId))
    if (loose.length) out.push({ id: "other", name: "More", note: "", dishes: loose })
    return out
  }, [categories, dishes])

  // Highlight the category currently on screen: the last section whose top has
  // reached the spot where a tapped tab lands it (the page's scroll-padding plus
  // the section's scroll-margin, read from the CSS so the two never disagree).
  useEffect(() => {
    const els = groups.map((g) => document.getElementById(`cat-${g.id}`)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    let frame = 0
    const update = () => {
      frame = 0
      const line =
        (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) +
        (parseFloat(getComputedStyle(els[0]).scrollMarginTop) || 0) +
        8
      let current = els[0]
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el
      setActive(current.id.replace("cat-", ""))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [groups])

  useEffect(() => {
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`)
    if (tab && tabsRef.current) {
      tabsRef.current.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" })
    }
  }, [active])

  return (
    <section id="menu" className="relative scroll-mt-16 bg-paper pt-20 pb-24 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow text-ink-soft">The full menu</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
              Cooked to order
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            {settings.orderingEnabled
              ? `Order for ${[settings.pickupEnabled && "pickup", settings.deliveryEnabled && "delivery"].filter(Boolean).join(" or ")}. Pay before ${settings.deliveryEnabled ? "delivery or " : ""}collection.`
              : "Online ordering is paused right now — the menu is here so you can plan your visit."}
          </p>
        </div>
      </div>

      {/* Sticky category bar */}
      <div className="sticky top-16 sm:top-24 z-30 mt-10 border-y border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 sm:px-8 lg:px-12">
          <div ref={tabsRef} className="no-scrollbar -mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 py-2.5">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#cat-${g.id}`}
                data-tab={g.id}
                aria-current={active === g.id ? "true" : undefined}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1",
                  active === g.id ? "bg-ink text-paper" : "text-ink/75 hover:bg-ink/5 hover:text-ink",
                )}
              >
                {g.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {groups.map((g) => (
          <div
            key={g.id}
            id={`cat-${g.id}`}
            className="grid scroll-mt-[4.5rem] gap-x-12 md:scroll-mt-12 border-b border-line py-12 last:border-b-0 md:py-16 lg:grid-cols-[15rem_minmax(0,1fr)]"
          >
            <div className="mb-6 lg:mb-0">
              {/* Title and note stick together, so a long title that wraps can never run into the note. */}
              <div className="lg:sticky lg:top-40">
                <h3 className="font-display text-3xl tracking-[-0.01em]">{g.name}</h3>
                {g.note ? <p className="mt-1 text-sm text-ink-soft">{g.note}</p> : null}
              </div>
            </div>
            <MenuGroupDishes id={g.id} name={g.name} dishes={g.dishes} />
          </div>
        ))}
      </div>
    </section>
  )
}

/** Sides and drinks never use booking windows, so they always stay a plain list. */
const PLAIN_CATEGORY = /^(cat-)?(sides?|drinks?)$/i

/**
 * Every other category is a price table. A dish with no booking window (e.g. a newly added chicken)
 * stays in the table: normal price, and a dash under the early-booking columns.
 */
function MenuGroupDishes({ id, name, dishes }: { id: string; name: string; dishes: Dish[] }) {
  const plainCategory = PLAIN_CATEGORY.test(id.trim()) || PLAIN_CATEGORY.test(name.trim())
  const hasWindows = dishes.some((d) => d.bookingPrices?.length)
  if (plainCategory || !hasWindows) {
    return (
      <ul className="grid gap-x-10 xl:grid-cols-2">
        {dishes.map((d) => (
          <MenuRow key={d.id} dish={d} />
        ))}
      </ul>
    )
  }
  return <BookingTable dishes={dishes} />
}

/** Dishes with early-booking prices, laid out like a price list: one column per booking window. */
function BookingTable({ dishes }: { dishes: Dish[] }) {
  const { settings } = useStore()
  const { lines } = useCart()
  const { openDish } = useDishDialog()
  const fmt = (c: number) => formatPrice(c, settings.currency, settings.locale)
  const tiers = dishes.find((d) => d.bookingPrices?.length)?.bookingPrices ?? []
  const best = tiers.length - 1

  // A slider line above the table that always shows when the table is wider than the screen,
  // because phones hide their own scroll bars until you scroll.
  const scroller = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState({ max: 0, pos: 0 })
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const update = () => setSlide({ max: Math.max(0, el.scrollWidth - el.clientWidth), pos: el.scrollLeft })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    el.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener("scroll", update)
    }
  }, [])

  return (
    // min-w-0 stops this grid cell stretching to the table's full width, which would widen the whole page on phones.
    <div className="min-w-0">
      {slide.max > 1 ? (
        <div className="mb-1">
          <input
            type="range"
            className="scroll-slider"
            min={0}
            max={Math.round(slide.max)}
            step={1}
            value={Math.round(slide.pos)}
            onChange={(e) => scroller.current?.scrollTo({ left: Number(e.target.value) })}
            aria-label="Slide to see all the booking prices"
          />
          <p className="text-center text-xs text-ink-soft">Slide to see all prices</p>
        </div>
      ) : null}
      <div
        ref={scroller}
        className="no-scrollbar relative -mx-4 overflow-x-auto overscroll-x-contain px-4 sm:mx-0 sm:px-0"
      >
        <table className="w-full min-w-[63rem] table-fixed sm:min-w-[54rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-ink/30 align-top">
              <th scope="col" className="w-72 pr-4 pb-3 text-xs sm:w-auto font-semibold tracking-wider text-ink-soft uppercase">
                Package
              </th>
              <th
                scope="col"
                className="w-40 px-5 pb-3 text-right text-xs font-semibold tracking-wider text-ink-soft uppercase"
              >
                0–29 days
                <span className="block font-normal tracking-normal normal-case">Normal price</span>
              </th>
              {tiers.map((t, i) => (
                <th
                  key={t.days}
                  scope="col"
                  className={cn(
                    "w-40 px-5 pb-3 text-right text-xs font-semibold tracking-wider uppercase",
                    i === best ? "text-brand" : "text-ink-soft",
                  )}
                >
                  {t.days}
                  <span className="block font-semibold tracking-normal text-brand normal-case">
                    Save {t.savePercent}%
                  </span>
                  {i === best ? (
                    <span className="block font-normal tracking-normal text-brand normal-case">Best value</span>
                  ) : null}
                </th>
              ))}
              <th scope="col" className="w-20 pb-3">
                <span className="sr-only">Add to order</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {dishes.map((d) => {
              const inCart = lines.filter((l) => l.dishId === d.id).reduce((n, l) => n + l.quantity, 0)
              const canOrder = d.available && settings.orderingEnabled
              return (
                <tr
                  key={d.id}
                  className={cn("border-b border-line align-middle last:border-b-0", !d.available && "text-ink/50")}
                >
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <button
                      type="button"
                      onClick={() => openDish(d.id)}
                      className="text-left"
                      aria-label={`${d.name}. View details`}
                    >
                      <span
                        className={cn(
                          "block font-display text-xl leading-tight text-ink",
                          !d.available && "opacity-50",
                        )}
                      >
                        {d.name}
                      </span>
                      {d.tagline ? <span className="mt-0.5 block text-sm text-ink-soft">{d.tagline}</span> : null}
                      {!d.available ? (
                        <span className="mt-1.5 inline-block rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
                          Unavailable
                        </span>
                      ) : null}
                    </button>
                  </th>
                  <td
                    className={cn(
                      "tabular px-5 py-4 text-right text-[0.9375rem] font-medium text-ink",
                      !d.available && "opacity-50",
                    )}
                  >
                    {fmt(d.priceCents)}
                  </td>
                  {tiers.map((tier, i) => {
                    const t = d.bookingPrices?.find((b) => b.days === tier.days)
                    return (
                      <td
                        key={tier.days}
                        className={cn(
                          "tabular px-5 py-4 text-right text-[0.9375rem] font-medium",
                          i === best ? "text-brand" : "text-ink",
                          !d.available && "opacity-50",
                        )}
                      >
                        {t ? fmt(t.priceCents) : <span className="text-ink-soft">–</span>}
                      </td>
                    )
                  })}
                  <td className="py-4 pr-1.5 pl-2 text-right">
                    {canOrder ? (
                      <button
                        type="button"
                        onClick={() => openDish(d.id)}
                        aria-label={`Choose booking window and add ${d.name} to order`}
                        className={cn(
                          "relative grid size-11 place-items-center rounded-full transition",
                          inCart ? "bg-ink text-paper" : "text-ink ring-1 ring-ink/20 hover:bg-ink hover:text-paper",
                        )}
                      >
                        <Plus className="size-5" />
                        {inCart ? (
                          <span className="tabular absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-[0.6875rem] leading-5 font-semibold text-white">
                            {inCart}
                          </span>
                        ) : null}
                      </button>
                    ) : null}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        Normal prices apply to bookings made less than 30 days ahead. Full payment is required to secure early-bird
        prices.
      </p>
    </div>
  )
}

function MenuRow({ dish }: { dish: Dish }) {
  const { settings } = useStore()
  const { add, lines } = useCart()
  const { openDish } = useDishDialog()
  const inCart = lines.find((l) => l.dishId === dish.id)?.quantity ?? 0
  const canOrder = dish.available && settings.orderingEnabled

  return (
    <li className="relative flex gap-4 border-b border-line py-5 last:border-b-0 sm:gap-5 xl:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
      <button
        type="button"
        onClick={() => openDish(dish.id)}
        className="flex min-w-0 flex-1 gap-4 text-left sm:gap-5"
        aria-label={`${dish.name}. View details`}
      >
        {dish.imageUrl ? (
          <DishImage
            src={dish.imageUrl}
            alt=""
            sizes="96px"
            className={cn("w-[4.75rem] shrink-0 sm:w-24", !dish.available && "opacity-50 grayscale")}
          />
        ) : null}
        <span className="min-w-0 flex-1 pt-1">
          <span className="flex items-baseline gap-3">
            <span className="font-display text-xl leading-tight text-ink">{dish.name}</span>
            <span className="tabular ml-auto shrink-0 text-[0.9375rem] font-medium text-ink">
              {formatPrice(dish.priceCents, settings.currency, settings.locale)}
            </span>
          </span>
          {dish.tagline ? (
            <span className="mt-1 line-clamp-2 block text-[0.9375rem] leading-snug text-ink-soft">{dish.tagline}</span>
          ) : null}
          <span className="mt-2 flex flex-wrap items-center gap-1.5">
            {!dish.available ? (
              <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">Unavailable</span>
            ) : null}
            {dish.dietary.map((t) => (
              <abbr
                key={t}
                title={DIETARY_LABELS[t].label}
                className="rounded-full px-2 py-0.5 text-xs font-semibold text-moss no-underline ring-1 ring-moss/25"
              >
                {DIETARY_LABELS[t].short}
              </abbr>
            ))}
          </span>
        </span>
      </button>
      {canOrder ? (
        <button
          type="button"
          onClick={() => add(dish)}
          aria-label={`Add ${dish.name} to order`}
          className={cn(
            "relative mt-1 grid size-11 shrink-0 place-items-center self-start rounded-full transition",
            inCart ? "bg-ink text-paper" : "text-ink ring-1 ring-ink/20 hover:bg-ink hover:text-paper",
          )}
        >
          <Plus className="size-5" />
          {inCart ? (
            <span className="tabular absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-[0.6875rem] leading-5 font-semibold text-white">
              {inCart}
            </span>
          ) : null}
        </button>
      ) : null}
    </li>
  )
}
