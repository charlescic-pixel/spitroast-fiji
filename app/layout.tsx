import type { Metadata, Viewport } from "next"
import { Alfa_Slab_One, Barlow, DM_Mono, Great_Vibes } from "next/font/google"
import { Toaster } from "sonner"
import { getStorefrontData } from "@/lib/data/storefront"
import "./globals.css"

const slab = Alfa_Slab_One({
  variable: "--font-slab",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
})

/** The flowing script from the logo, used for the restaurant name in the footer. */
const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
})

/** The typewriter-style font used for the Journal Q&A. */
const mono = DM_Mono({
  variable: "--font-journal",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
})

const barlow = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getStorefrontData()
  const title = `${settings.name} — ${settings.tagline}`
  return {
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
    title: { default: title, template: `%s · ${settings.name}` },
    description: settings.description,
    openGraph: {
      title,
      description: settings.description,
      images: [{ url: "/images/dishes/ember-ribeye.webp", width: 1000, height: 1000 }],
      type: "website",
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#e4d6bd",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${slab.variable} ${script.variable} ${mono.variable} ${barlow.variable} antialiased`}>
      <body className="min-h-svh">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            classNames: {
              toast: "!rounded-2xl !bg-ink !text-paper !border-0 !shadow-xl",
              actionButton: "!bg-paper !text-ink !rounded-full !font-medium",
            },
          }}
        />
      </body>
    </html>
  )
}
