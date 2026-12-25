"use client"

import { max, scaleBand, scaleLinear } from "d3"
import { formatPrice } from "@/lib/money"
import type { Order, Settings } from "@/lib/types"

/** "2026-12-21" in the restaurant's own timezone. */
export function dayKey(iso: string | number | Date, timeZone: string) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso))
  } catch {
    return new Date(iso).toISOString().slice(0, 10)
  }
}

function weekday(date: Date, settings: Settings) {
  try {
    return new Intl.DateTimeFormat(settings.locale, { timeZone: settings.timezone, weekday: "short" }).format(date)
  } catch {
    return date.toLocaleDateString(undefined, { weekday: "short" })
  }
}

const W = 640
const H = 220
const M = { top: 24, right: 8, bottom: 28, left: 8 }

/** Bar chart of sales per day for the last 7 days (cancelled orders left out). D3 does the maths; React draws the SVG. */
export function SalesChart({ orders, settings, now }: { orders: Order[]; settings: Settings; now: number }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now - (6 - i) * 86_400_000)
    return { key: dayKey(date, settings.timezone), label: weekday(date, settings), totalCents: 0, orders: 0 }
  })
  for (const o of orders) {
    if (o.status === "cancelled") continue
    const day = days.find((d) => d.key === dayKey(o.createdAt, settings.timezone))
    if (day) {
      day.totalCents += o.totalCents
      day.orders += 1
    }
  }

  const x = scaleBand<string>()
    .domain(days.map((d) => d.key))
    .range([M.left, W - M.right])
    .padding(0.3)
  const y = scaleLinear()
    .domain([0, max(days, (d) => d.totalCents) || 1])
    .range([H - M.bottom, M.top])

  const fmt = (c: number) => formatPrice(c, settings.currency, settings.locale)
  const weekTotal = days.reduce((n, d) => n + d.totalCents, 0)
  const weekOrders = days.reduce((n, d) => n + d.orders, 0)

  return (
    <section className="rounded-3xl bg-paper p-5 ring-1 ring-ink/8 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl">Sales, last 7 days</h2>
        <p className="tabular text-sm text-ink-soft">
          {fmt(weekTotal)} · {weekOrders} {weekOrders === 1 ? "order" : "orders"}
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Sales per day for the last 7 days: ${days.map((d) => `${d.label} ${fmt(d.totalCents)}`).join(", ")}`}
        className="mt-4 h-auto w-full"
      >
        <line x1={M.left} x2={W - M.right} y1={y(0)} y2={y(0)} className="stroke-ink/15" />
        {days.map((d, i) => {
          const isToday = i === days.length - 1
          const bx = x(d.key) ?? 0
          const barH = Math.max(y(0) - y(d.totalCents), d.totalCents > 0 ? 2 : 0)
          return (
            <g key={d.key}>
              <rect x={bx} y={y(0) - barH} width={x.bandwidth()} height={barH} rx={6} className={isToday ? "fill-brand" : "fill-ink/20"}>
                <title>{`${d.label}: ${fmt(d.totalCents)} from ${d.orders} ${d.orders === 1 ? "order" : "orders"}`}</title>
              </rect>
              {d.totalCents > 0 ? (
                <text x={bx + x.bandwidth() / 2} y={y(0) - barH - 6} textAnchor="middle" className="fill-ink text-[11px] font-medium">
                  {fmt(d.totalCents)}
                </text>
              ) : null}
              <text x={bx + x.bandwidth() / 2} y={H - 8} textAnchor="middle" className={isToday ? "fill-ink text-xs font-semibold" : "fill-ink-soft text-xs"}>
                {isToday ? "Today" : d.label}
              </text>
            </g>
          )
        })}
      </svg>
      {weekOrders === 0 ? <p className="mt-1 text-center text-sm text-ink-soft">No orders yet. Bars appear here as orders come in.</p> : null}
    </section>
  )
}
