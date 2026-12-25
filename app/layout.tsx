import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Toaster } from "sonner"
import { getStorefrontData } from "@/lib/data/storefront"
import "./globals.css"

// Fonts are saved in app/fonts, so the site never has to download them (works offline too).
const slab = localFont({
  src: "./fonts/alfa-slab-one-400.woff2",
  variable: "--font-slab",
  weight: "400",
  display: "swap",
})

/** The flowing script from the logo, used for the restaurant name in the footer. */
const script = localFont({
  src: "./fonts/great-vibes-400.woff2",
  variable: "--font-script",
  weight: "400",
  display: "swap",
})

/** The typewriter-style font used for the Journal Q&A. */
const mono = localFont({
  src: [
    { path: "./fonts/dm-mono-400.woff2", weight: "400" },
    { path: "./fonts/dm-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-journal",
  display: "swap",
})

const barlow = localFont({
  src: [
    { path: "./fonts/barlow-400.woff2", weight: "400" },
    { path: "./fonts/barlow-500.woff2", weight: "500" },
    { path: "./fonts/barlow-600.woff2", weight: "600" },
    { path: "./fonts/barlow-700.woff2", weight: "700" },
  ],
  variable: "--font-body",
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
