// Merchandise: one object per item. Add a new object here to add an item to the /merchandise page.
// Add a photo by putting it in public/images/merch/ and setting `image` (e.g. "/images/merch/tee.webp").
export type MerchItem = {
  name: string
  price: string // as shown on the page, e.g. "$45 FJD"
  description: string
  image?: string
  imageAlt?: string
}

export const MERCH: MerchItem[] = [
  { name: "Spitroast Tee", price: "$45 FJD", description: "Black cotton tee with the Spitroast script logo." },
  { name: "Spitroast Cap", price: "$35 FJD", description: "Black cap, embroidered logo." },
  { name: "Spitroast Apron", price: "$60 FJD", description: "The same apron our chefs wear in the kitchen." },
]
