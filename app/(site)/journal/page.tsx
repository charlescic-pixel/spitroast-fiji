import type { Metadata } from "next"
import { Owner } from "@/components/site/owner"

export const metadata: Metadata = { title: "Journal" }

export default function OwnerPage() {
  return <Owner />
}
