import {
  Geist_Mono,
  Inter,
  Markazi_Text,
  Newsreader,
  Vazirmatn,
} from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

// Put system fallbacks after both web fonts so Persian glyphs reach the Persian face.
const newsreader = Newsreader({
  subsets: ["latin"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
