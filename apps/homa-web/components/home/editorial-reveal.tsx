"use client"

import type { ReactNode } from "react"

import { useHomeReveal } from "./use-home-reveal"

export function EditorialReveal({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  const root = useHomeReveal("-10% 0px")

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
