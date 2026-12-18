import type { Metadata } from "next"
import { Owner } from "@/components/site/owner"

export const metadata: Metadata = { title: "Meet the owner" }

export default function OwnerPage() {
  return <Owner />
}
