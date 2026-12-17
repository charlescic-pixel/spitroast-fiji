import { MAX_QUANTITY } from "./checkout-schema"
import type { Dish, Fulfillment, OrderItem, Settings } from "./types"

/**
 * The price of one dish for a chosen early-booking window. No window means the
 * normal price. Returns null when the dish has no such window.
 */
export function unitPriceFor(
  dish: Pick<Dish, "priceCents" | "bookingPrices">,
  tier?: string,
): { priceCents: number; savePercent: number } | null {
  if (!tier) return { priceCents: dish.priceCents, savePercent: 0 }
  const t = dish.bookingPrices?.find((b) => b.days === tier)
  return t ? { priceCents: t.priceCents, savePercent: t.savePercent } : null
}

/** How a dish is named on orders and in the cart, including the booking window if there is one. */
export function lineName(name: string, tier?: string): string {
  return tier ? `${name} (book ${tier} ahead)` : name
}

export type PricedOrder = {
  ok: true
  items: OrderItem[]
  subtotalCents: number
  deliveryFeeCents: number
  totalCents: number
}

export type PricingError = {
  ok: false
  code: "empty" | "unknown_dish" | "unavailable" | "quantity" | "fulfillment" | "minimum" | "ordering_off"
  message: string
  dishIds?: string[]
}

/**
 * The single source of truth for what an order costs. Used by the server for
 * real orders and by the browser for the demo, so both behave identically.
 */
export function priceOrder(
  catalog: Pick<Dish, "id" | "name" | "priceCents" | "available" | "bookingPrices">[],
  settings: Pick<
    Settings,
    "orderingEnabled" | "pickupEnabled" | "deliveryEnabled" | "deliveryFeeCents" | "deliveryMinimumCents"
  >,
  lines: { dishId: string; quantity: number; tier?: string }[],
  fulfillment: Fulfillment,
): PricedOrder | PricingError {
  if (!settings.orderingEnabled) {
    return { ok: false, code: "ordering_off", message: "Online ordering is paused right now." }
  }
  if (fulfillment === "pickup" && !settings.pickupEnabled) {
    return { ok: false, code: "fulfillment", message: "Pickup isn't available at the moment." }
  }
  if (fulfillment === "delivery" && !settings.deliveryEnabled) {
    return { ok: false, code: "fulfillment", message: "Delivery isn't available at the moment." }
  }

  // Merge duplicate lines so a client can't sneak past per-line quantity limits.
  const merged = new Map<string, { dishId: string; tier?: string; quantity: number }>()
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      return { ok: false, code: "quantity", message: "Each item needs a quantity of at least one." }
    }
    const key = `${line.dishId}|${line.tier ?? ""}`
    const prev = merged.get(key)
    merged.set(key, { dishId: line.dishId, tier: line.tier, quantity: (prev?.quantity ?? 0) + line.quantity })
  }
  if (merged.size === 0) return { ok: false, code: "empty", message: "Your order is empty." }

  const byId = new Map(catalog.map((d) => [d.id, d]))
  const unknown: string[] = []
  const unavailable: string[] = []
  const items: OrderItem[] = []

  for (const { dishId, tier, quantity } of merged.values()) {
    const dish = byId.get(dishId)
    if (!dish) {
      unknown.push(dishId)
      continue
    }
    if (!dish.available) {
      unavailable.push(dishId)
      continue
    }
    const unit = unitPriceFor(dish, tier)
    if (!unit) {
      unknown.push(dishId)
      continue
    }
    if (quantity > MAX_QUANTITY) {
      return {
        ok: false,
        code: "quantity",
        message: `You can order up to ${MAX_QUANTITY} of ${dish.name} online. Call us for larger orders.`,
        dishIds: [dishId],
      }
    }
    items.push({
      dishId,
      name: lineName(dish.name, tier),
      unitPriceCents: unit.priceCents,
      quantity,
      lineTotalCents: unit.priceCents * quantity,
    })
  }

  if (unknown.length) {
    return {
      ok: false,
      code: "unknown_dish",
      message: "Part of your order is no longer on the menu. Please review your cart.",
      dishIds: unknown,
    }
  }
  if (unavailable.length) {
    return {
      ok: false,
      code: "unavailable",
      message: "Something in your order has just sold out. Please review your cart.",
      dishIds: unavailable,
    }
  }

  const subtotalCents = items.reduce((sum, i) => sum + i.lineTotalCents, 0)
  if (fulfillment === "delivery" && subtotalCents < settings.deliveryMinimumCents) {
    return {
      ok: false,
      code: "minimum",
      message: "Your order is below the minimum for delivery.",
    }
  }
  const deliveryFeeCents = fulfillment === "delivery" ? settings.deliveryFeeCents : 0
  return { ok: true, items, subtotalCents, deliveryFeeCents, totalCents: subtotalCents + deliveryFeeCents }
}
