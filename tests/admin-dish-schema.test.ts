import { describe, expect, it } from "vitest"
import { dishInputSchema } from "@/lib/admin-schemas"
import { seedDishes } from "@/lib/seed"

describe("dishInputSchema", () => {
  it("keeps early-booking prices when a dish is saved from the dashboard", () => {
    const pig = seedDishes.find((d) => d.bookingPrices?.length)!
    const parsed = dishInputSchema.safeParse(pig)
    expect(parsed.success).toBe(true)
    if (!parsed.success) return
    expect(parsed.data.bookingPrices).toEqual(pig.bookingPrices)
  })

  it("still accepts dishes with a single price", () => {
    const plain = seedDishes.find((d) => !d.bookingPrices)!
    const parsed = dishInputSchema.safeParse(plain)
    expect(parsed.success).toBe(true)
    expect(parsed.success && parsed.data.bookingPrices).toBeUndefined()
  })

  it("rejects an unnamed booking window or a bad percentage", () => {
    const pig = seedDishes.find((d) => d.bookingPrices?.length)!
    expect(dishInputSchema.safeParse({ ...pig, bookingPrices: [{ days: "", savePercent: 5, priceCents: 100 }] }).success).toBe(false)
    expect(dishInputSchema.safeParse({ ...pig, bookingPrices: [{ days: "30 days", savePercent: 150, priceCents: 100 }] }).success).toBe(false)
  })
})
