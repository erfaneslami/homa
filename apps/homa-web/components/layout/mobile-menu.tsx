"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { headerCopy } from "@/content/navigation"
import type { Locale } from "@/i18n/routing"

import { LanguageSwitcher } from "./language-switcher"
import { NavigationLinks } from "./navigation-links"

const menuButtonClass =
  "homa-focus size-11 rounded-none border-0 hover:bg-transparent hover:text-current aria-expanded:bg-transparent aria-expanded:text-current"

function MenuGlyph() {
  return (
    <span aria-hidden="true" className="homa-menu-glyph relative block h-3 w-6">
      <span />
      <span />
    </span>
  )
}

export function MobileMenu({
  locale,
  homeHref,
  logo,
}: {
  locale: Locale
  homeHref: string
  logo: ReactNode
}) {
  const pathname = usePathname()
  const panelId = useId()
  const closeButton = useRef<HTMLButtonElement>(null)
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const copy = headerCopy[locale]

  if (openPath !== null && !open) setOpenPath(null)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)")
    function closeAtDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpenPath(null)
    }

    desktop.addEventListener("change", closeAtDesktop)
    return () => desktop.removeEventListener("change", closeAtDesktop)
  }, [])

  function close() {
    setOpenPath(null)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => setOpenPath(nextOpen ? pathname : null)}
    >
      <DialogTrigger
        aria-label={copy.openMenu}
        aria-expanded={open}
        aria-controls={panelId}
        className="justify-self-end lg:hidden"
        render={<Button variant="ghost" className={menuButtonClass} />}
      >
        <MenuGlyph />
      </DialogTrigger>
      <DialogContent
        id={panelId}
        variant="fullscreen"
        showCloseButton={false}
        initialFocus={closeButton}
        className="homa-menu flex flex-col lg:hidden"
      >
        <DialogTitle className="sr-only">{copy.menu}</DialogTitle>
        <div className="relative z-10 flex h-16 shrink-0 items-center justify-between px-6">
          <Link
            href={homeHref}
            aria-label={copy.home}
            onClick={close}
            className="inline-flex min-h-11 items-center homa-focus"
          >
            {logo}
          </Link>
          <DialogClose
            ref={closeButton}
            aria-label={copy.closeMenu}
            aria-controls={panelId}
            aria-expanded={open}
            render={<Button variant="ghost" className={menuButtonClass} />}
          >
            <MenuGlyph />
          </DialogClose>
        </div>
        <div className="homa-menu-surface absolute inset-0 flex flex-col pt-16">
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pt-10">
            <NavigationLinks locale={locale} mobile onSelect={close} />
            <div className="mt-auto pt-8">
              <Separator className="bg-(--homa-menu-divider)" />
              <div className="mt-2">
                <LanguageSwitcher locale={locale} onSelect={close} />
              </div>
              <p className="text-sm leading-relaxed opacity-75">
                {copy.studio}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
