import type { Metadata } from "next"
import {
  Geist_Mono,
  Inter,
  Markazi_Text,
  Newsreader,
  Vazirmatn,
} from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import "../globals.css"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { appleStartupImages } from "@/content/launch"
import { routing } from "@/i18n/routing"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  appleWebApp: {
    capable: true,
    title: "Homa",
    startupImage: appleStartupImages,
  },
  // Next emits the generic capability tag. Include Safari's original tag too.
  other: { "apple-mobile-web-app-capable": "yes" },
}

// Put system fallbacks after both web fonts so Persian glyphs reach the Persian face.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  adjustFontFallback: false,
})
const markaziText = Markazi_Text({
  preload: false,
  variable: "--font-markazi-text",
  adjustFontFallback: false,
})
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  adjustFontFallback: false,
})
const vazirmatn = Vazirmatn({
  preload: false,
  variable: "--font-vazirmatn",
  adjustFontFallback: false,
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={cn(
        "antialiased",
        newsreader.variable,
        markaziText.variable,
        inter.variable,
        vazirmatn.variable,
        fontMono.variable
      )}
    >
      <body>
        <ThemeProvider>
          <SiteHeader locale={locale} />
          <main
            id="main-content"
            tabIndex={-1}
            className="scroll-mt-16 lg:scroll-mt-20"
          >
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
