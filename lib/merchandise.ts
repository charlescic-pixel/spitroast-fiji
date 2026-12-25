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
  { name: "Spitroast Tee", price: "$45 FJD", description: "Cream cotton tee with the Spitroast script logo.", image: "/images/merch/spitroast-tee-heart.jpg", imageAlt: "Model wearing a cream tee with the Spitroast Fiji logo in black script on the left chest" },
  { name: "Spitroast Long Sleeve", price: "$55 FJD", description: "Green long sleeve tee with the Spitroast script logo in white.", image: "/images/merch/spitroast-longsleeve-heart.jpg", imageAlt: "Model wearing a green long sleeve tee with the Spitroast Fiji logo in white script on the left chest" },
  { name: "Spitroast Cap", price: "$35 FJD", description: "Dark brown cap with the Spitroast script logo embroidered in white.", image: "/images/merch/spitroast-cap-big.jpg", imageAlt: "Dark brown cap with the Spitroast Fiji logo in white script on the front" },
  { name: "Spitroast Apron", price: "$60 FJD", description: "The same apron our chefs wear in the kitchen." },
]
