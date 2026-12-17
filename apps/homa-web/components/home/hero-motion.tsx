"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function HeroMotion({ children }: { children: ReactNode }) {
  const media = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = media.current
    if (!element) return

    const canAnimate = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)"
    )
    let frame: number | undefined

    function update() {
      frame = undefined
      const progress = Math.min(Math.max(window.scrollY / 360, 0), 1)
      element?.style.setProperty("--hero-portrait-y", `${-20 * progress}px`)
      element?.style.setProperty("--hero-detail-y", `${-50 * progress}px`)
    }

    function onScroll() {
      frame ??= window.requestAnimationFrame(update)
    }

    function stop() {
      window.removeEventListener("scroll", onScroll)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      frame = undefined
      element?.style.removeProperty("--hero-portrait-y")
      element?.style.removeProperty("--hero-detail-y")
    }

    function syncPreference() {
      if (canAnimate.matches) {
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
      } else {
        stop()
      }
    }

    syncPreference()
    canAnimate.addEventListener("change", syncPreference)
    return () => {
      canAnimate.removeEventListener("change", syncPreference)
      stop()
    }
  }, [])

  return (
    <div ref={media} className="relative">
      {children}
    </div>
  )
}
