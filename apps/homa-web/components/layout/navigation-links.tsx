"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { headerCopy, navigation } from "@/content/navigation"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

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

  return (
    <nav aria-label={headerCopy[locale].main}>
      <ul
        className={cn(
          "flex",
          mobile ? "flex-col gap-1" : "items-center gap-6 xl:gap-8"
        )}
      >
        {navigation.map(({ slug, label }, index) => {
          const href = getPathname({ href: `/${slug}`, locale })
          const active = pathname === href

          return (
            <li
              key={slug}
              className={mobile ? "homa-menu-item" : undefined}
              style={
                mobile ? { transitionDelay: `${index * 60}ms` } : undefined
              }
            >
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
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
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
