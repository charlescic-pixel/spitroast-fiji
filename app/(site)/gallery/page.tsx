import type { Metadata } from "next"
import { Gallery } from "@/components/site/gallery"

export const metadata: Metadata = { title: "Past orders" }

export default function GalleryPage() {
  return <Gallery />
}
