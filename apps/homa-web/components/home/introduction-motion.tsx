"use client"

import type { ReactNode } from "react"

import { useHomeReveal } from "./use-home-reveal"

export function IntroductionMotion({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  const root = useHomeReveal()

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
