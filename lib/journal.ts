// The Journal: one entry per story. Add a new object here (and a page for it) to add a new story.
export type JournalEntry = {
  href: string
  title: string
  date: string // the day it was posted, as shown on the page
  blurb: string
  image: string
  imageAlt: string
}

export const JOURNAL: JournalEntry[] = [
  {
    href: "/journal/people",
    title: "People",
    date: "December 18, 2026",
    blurb: "Meet Leon Cokanasiga, co-owner and exec chef.",
    image: "/images/owner/owner-chef-3.webp",
    imageAlt: "Leon Cokanasiga in a black apron and cap, giving a thumbs up over a tray of carved roast pork",
  },
]
