"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function HeaderFrame({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = header.current
    if (!element) return

    function updateScrollState() {
      element?.toggleAttribute("data-scrolled", window.scrollY > 8)
    }

    updateScrollState()
    window.addEventListener("scroll", updateScrollState, { passive: true })

    // The locale layout can remount during navigation within the same document.
    const documentRoot = document.documentElement
    if (!documentRoot.hasAttribute("data-homa-logo-played")) {
      documentRoot.setAttribute("data-homa-logo-played", "")
      element.setAttribute("data-draw-logo", "")
    }

    return () => window.removeEventListener("scroll", updateScrollState)
  }, [])

  return (
    <header ref={header} className="homa-header fixed inset-x-0 top-0 z-30">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        {children}
      </div>
    </header>
  )
}
