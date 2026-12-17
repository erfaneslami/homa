"use client"

import { useEffect, type ReactNode } from "react"

import { useHomeReveal } from "./use-home-reveal"

export function FeaturedStoryMotion({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  const root = useHomeReveal()

  useEffect(() => {
    const media = root.current?.querySelector(
      "[data-home-reveal='story-media']"
    )
    const detail = media?.querySelector<HTMLElement>("[data-story-parallax]")
    if (!media || !detail) return

    const canAnimate = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)"
    )
    let frame: number | undefined

    const update = () => {
      frame = undefined
      const bounds = media.getBoundingClientRect()
      const viewport = window.innerHeight
      const progress = Math.min(
        1,
        Math.max(0, (viewport - bounds.top) / (viewport + bounds.height))
      )
      detail.style.setProperty("--story-detail-y", `${20 - 40 * progress}px`)
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(update)
    }

    const stop = () => {
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      frame = undefined
      detail.style.removeProperty("--story-detail-y")
    }

    function syncPreference() {
      if (!canAnimate.matches) {
        stop()
        return
      }

      scheduleUpdate()
      window.addEventListener("scroll", scheduleUpdate, { passive: true })
      window.addEventListener("resize", scheduleUpdate)
    }

    syncPreference()
    canAnimate.addEventListener("change", syncPreference)
    return () => {
      canAnimate.removeEventListener("change", syncPreference)
      stop()
    }
  }, [root])

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
