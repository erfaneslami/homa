import Link from "next/link"

import { HomaLogo } from "@/components/brand/homa-logo"
import { headerCopy } from "@/content/navigation"
import { getPathname, type Locale } from "@/i18n/routing"

import { HeaderFrame } from "./header-frame"
import { LanguageSwitcher } from "./language-switcher"
import { MobileMenu } from "./mobile-menu"
import { NavigationLinks } from "./navigation-links"

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = headerCopy[locale]
  const homeHref = getPathname({ href: "/", locale })
  const logo = <HomaLogo />

  return (
    <>
      <a
        href="#main-content"
        className="sr-only homa-focus focus:not-sr-only focus:fixed focus:start-4 focus:top-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-homa-ivory focus:px-4 focus:text-homa-ink"
      >
        {copy.skip}
      </a>
      <HeaderFrame>
        <Link
          href={homeHref}
          aria-label={copy.home}
          className="inline-flex min-h-11 items-center justify-self-start homa-focus"
        >
          {logo}
        </Link>
        <div className="hidden lg:block">
          <NavigationLinks locale={locale} />
        </div>
        <div className="hidden justify-self-end lg:block">
          <LanguageSwitcher locale={locale} />
        </div>
        <MobileMenu locale={locale} homeHref={homeHref} logo={logo} />
      </HeaderFrame>
      <div className="h-16 lg:h-20" aria-hidden="true" />
    </>
  )
}
