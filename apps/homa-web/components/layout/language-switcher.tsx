"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useSyncExternalStore, type MouseEvent } from "react"

import { headerCopy, languages } from "@/content/navigation"
import { getPathname, routing, type Locale } from "@/i18n/routing"

type LanguageSwitcherProps = {
  locale: Locale
  onSelect?: () => void
}

function subscribeToHash(update: () => void) {
  window.addEventListener("hashchange", update)
  return () => window.removeEventListener("hashchange", update)
}

function LanguageLinks({
  locale,
  onSelect,
  pathname,
  suffix = "",
}: LanguageSwitcherProps & { pathname: string; suffix?: string }) {
  return (
    <div
      role="group"
      aria-label={headerCopy[locale].language}
      dir="ltr"
      className="inline-flex items-center gap-0.5 font-sans text-xs tracking-[0.07em]"
    >
      {routing.locales.map((language, index) => {
        const { abbreviation, name } = languages[language]
        const href = getPathname({ href: pathname, locale: language })

        function select(event: MouseEvent<HTMLAnchorElement>) {
          // Read the live URL in case a fragment changed through history.pushState.
          event.currentTarget.href = href + location.search + location.hash
          onSelect?.()
        }

        return (
          <div key={language} className="flex items-center gap-0.5">
            {index > 0 && (
              <span aria-hidden="true" className="opacity-60">
                /
              </span>
            )}
            {locale === language ? (
              <span
                lang={language}
                aria-label={name}
                aria-current="true"
                className="inline-flex min-h-11 min-w-11 items-center justify-center font-semibold"
              >
                {abbreviation}
              </span>
            ) : (
              <a
                href={href + suffix}
                hrefLang={language}
                lang={language}
                aria-label={name}
                onClick={select}
                className="inline-flex min-h-11 min-w-11 items-center justify-center font-medium opacity-70 homa-focus hover:opacity-100 focus-visible:opacity-100"
              >
                {abbreviation}
              </a>
            )}
          </div>
        )
      })}
    </div>
  )
}

function LanguageLinksWithUrlState(
  props: LanguageSwitcherProps & { pathname: string }
) {
  const query = useSearchParams().toString()
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => location.hash,
    () => ""
  )

  return <LanguageLinks {...props} suffix={(query ? `?${query}` : "") + hash} />
}

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  const localePrefix = `/${props.locale}`
  const pathname = usePathname().slice(localePrefix.length) || "/"

  return (
    <Suspense fallback={<LanguageLinks {...props} pathname={pathname} />}>
      <LanguageLinksWithUrlState {...props} pathname={pathname} />
    </Suspense>
  )
}
