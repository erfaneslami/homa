"use client"

import { useEffect, useRef } from "react"

export function useHomeReveal(rootMargin = "0px 0px -24px") {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element || !("IntersectionObserver" in window)) return

    const targets = element.querySelectorAll<HTMLElement>("[data-home-reveal]")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          entry.target.removeAttribute("data-reveal-pending")
          entry.target.setAttribute("data-revealed", "")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin }
    )

    for (const target of targets) {
      if (target.hasAttribute("data-revealed")) continue
      target.setAttribute("data-reveal-pending", "")
      observer.observe(target)
    }

    return () => {
      observer.disconnect()
      for (const target of targets)
        target.removeAttribute("data-reveal-pending")
    }
  }, [rootMargin])

  return root
}
