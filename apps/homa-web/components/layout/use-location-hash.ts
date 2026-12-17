"use client"

import { useSyncExternalStore } from "react"

function subscribeToHash(update: () => void) {
  window.addEventListener("hashchange", update)
  return () => window.removeEventListener("hashchange", update)
}

export function useLocationHash() {
  return useSyncExternalStore(
    subscribeToHash,
    () => location.hash,
    () => ""
  )
}
