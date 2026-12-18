import type { Metadata } from "next"
import { Owner } from "@/components/site/owner"

export const metadata: Metadata = { title: "People" }

export default function PeoplePage() {
  return <Owner />
}
