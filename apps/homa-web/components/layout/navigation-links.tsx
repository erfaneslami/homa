"use client"

import { usePathname } from "next/navigation"

import { headerCopy, navigation } from "@/content/navigation"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

import { useLocationHash } from "./use-location-hash"

type NavigationLinksProps = {
  locale: Locale
  mobile?: boolean
  onSelect?: () => void
}

export function NavigationLinks({
  locale,
  mobile = false,
  onSelect,
}: NavigationLinksProps) {
  const pathname = usePathname()
  const hash = useLocationHash()
  const home = getPathname({ href: "/", locale })

  return (
    <nav aria-label={headerCopy[locale].main}>
      <ul
        className={cn(
          "flex",
          mobile ? "flex-col gap-1" : "items-center gap-6 xl:gap-8"
        )}
      >
        {navigation.map(({ slug, homeSection, label }, index) => {
          const fragment = `#${homeSection}`
          const active = pathname === home && hash === fragment

          return (
            <li
              key={slug}
              className={mobile ? "homa-menu-item" : undefined}
              style={
                mobile ? { transitionDelay: `${index * 60}ms` } : undefined
              }
            >
              <a
                href={`${home}${fragment}`}
                aria-current={active ? "location" : undefined}
                onClick={onSelect}
                className={cn(
                  "inline-flex min-h-11 items-center text-start homa-focus",
                  mobile
                    ? "gap-4 py-1 font-heading text-[clamp(2rem,7vw,2.75rem)] leading-[1.13] font-medium"
                    : "min-w-11 justify-center text-[15px] font-medium whitespace-nowrap"
                )}
              >
                {mobile && (
                  <span
                    aria-hidden="true"
                    dir="ltr"
                    className="min-w-5 self-center font-sans text-xs font-light text-(color:--homa-menu-number) tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="homa-nav-label relative inline-block">
                  {label[locale]}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
