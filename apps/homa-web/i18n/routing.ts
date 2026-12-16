import { createNavigation } from "next-intl/navigation"
import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "fa"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]

export const { getPathname } = createNavigation(routing)
