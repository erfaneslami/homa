"use client"

import { useEffect, useRef, type ReactNode } from "react"

const HOLD = 1.4
const COVER = 0.7
const REVEAL = 0.85
const STAGGER = 0.08
// The reference allots four stagger steps to each half of a five-pane wipe.
const TRANSITION = COVER + REVEAL + 8 * STAGGER
const CYCLE = HOLD + TRANSITION
const SCRUB_MS = 1000

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const easeOut = (value: number) => 1 - (1 - value) ** 3

function revealOnEntry(photos: HTMLElement[]) {
  if (!("IntersectionObserver" in window)) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.removeAttribute("data-samples-awaiting")
        target.setAttribute("data-samples-seen", "")
        target.setAttribute("data-samples-revealed", "")
        observer.unobserve(target)
      }
    },
    { rootMargin: "-10% 0px" }
  )

  for (const photo of photos) {
    if (photo.hasAttribute("data-samples-seen")) continue
    // Keep an already visible photo in place when switching away from pinning.
    const { top, bottom } = photo.getBoundingClientRect()
    if (bottom > 0 && top < window.innerHeight * 0.9) {
      photo.setAttribute("data-samples-seen", "")
      continue
    }

    photo.setAttribute("data-samples-awaiting", "")
    observer.observe(photo)
  }

  return () => {
    observer.disconnect()
    for (const photo of photos) photo.removeAttribute("data-samples-awaiting")
  }
}

function pinChapters(track: HTMLDivElement, direction: "ltr" | "rtl") {
  const stage = track.querySelector<HTMLElement>("[data-samples-stage]")
  const currentLabel = track.querySelector<HTMLElement>(
    "[data-samples-current]"
  )
  const fill = track.querySelector<HTMLElement>("[data-samples-fill]")
  const chapters = Array.from(
    track.querySelectorAll<HTMLElement>("[data-samples-chapter]"),
    (article) => ({
      number: article.dataset.samplesNumber ?? "",
      copy: article.querySelector<HTMLElement>("[data-samples-copy]"),
      photos: Array.from(
        article.querySelectorAll<HTMLElement>("[data-samples-photo]")
      ),
    })
  )
  if (!stage || !currentLabel || !fill || !chapters.length) return

  const length = chapters.length * CYCLE - TRANSITION
  const sign = direction === "rtl" ? -1 : 1
  let visibleChapter = -1
  let previousProgress = -1
  let current = 0
  let from = 0
  let target = 0
  let started = 0
  let measure = true
  let frame: number | undefined

  const paint = (progress: number) => {
    if (progress === previousProgress) return
    previousProgress = progress
    const time = progress * length
    const index = Math.min(
      chapters.length - 1,
      Math.floor((time + TRANSITION / 2) / CYCLE)
    )
    if (index !== visibleChapter) {
      visibleChapter = index
      currentLabel.textContent = chapters[index].number
    }
    fill.style.setProperty("--samples-progress", String(progress))

    chapters.forEach(({ copy, photos }, chapterIndex) => {
      const previousExit = (chapterIndex - 1) * CYCLE + HOLD
      const exit = chapterIndex * CYCLE + HOLD
      const first = chapterIndex === 0
      const last = chapterIndex === chapters.length - 1
      const copyIn = first ? 1 : clamp((time - previousExit - COVER) / 0.55)
      const copyOut = last ? 0 : clamp((time - exit - 0.55) / 0.65)

      copy?.style.setProperty(
        "--samples-opacity",
        String(copyIn * (1 - copyOut))
      )
      copy?.style.setProperty("--samples-y", `${16 * (1 - copyIn - copyOut)}px`)

      photos.forEach((photo, photoIndex) => {
        const delay = photoIndex * STAGGER
        const enter = first
          ? 1
          : clamp((time - previousExit - COVER - delay) / REVEAL)
        const leave = last
          ? 0
          : clamp((time - exit - delay) / (COVER + 4 * STAGGER))
        const fadeOut = last ? 0 : clamp((time - exit - COVER - delay) / REVEAL)
        const opacity = enter * (1 - fadeOut)
        const offset = (15 + photoIndex * 8) * (1 - enter) - 8 * leave

        photo.style.setProperty("--samples-opacity", String(opacity))
        photo.style.setProperty("--samples-x", `${sign * offset}%`)
        photo.style.setProperty("--samples-inset", `${100 * (1 - enter)}%`)
        photo.style.setProperty("--samples-scale", String(1.06 - 0.06 * enter))
      })
    })
  }

  const readProgress = () => {
    const pinInset = parseFloat(getComputedStyle(stage).insetBlockStart)
    const distance = Math.max(1, track.offsetHeight - stage.offsetHeight)
    // The stage inset is fixed, while the track's viewport position follows scrolling.
    return clamp((pinInset - track.getBoundingClientRect().top) / distance)
  }

  function schedule() {
    frame ??= window.requestAnimationFrame(update)
  }

  function update(now: number) {
    frame = undefined
    const elapsed = clamp((now - started) / SCRUB_MS)
    current = elapsed === 1 ? target : from + (target - from) * easeOut(elapsed)

    if (measure) {
      measure = false
      const next = readProgress()
      if (next !== target) {
        from = current
        target = next
        started = now
      }
    }

    paint(current)
    if (current !== target) schedule()
  }

  function onScroll() {
    measure = true
    schedule()
  }

  track.setAttribute("data-samples-pinned", "")
  current = from = target = readProgress()
  paint(current)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll)

  return () => {
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
    if (frame !== undefined) window.cancelAnimationFrame(frame)
    track.removeAttribute("data-samples-pinned")
    fill.style.removeProperty("--samples-progress")
    for (const { copy, photos } of chapters) {
      copy?.style.removeProperty("--samples-opacity")
      copy?.style.removeProperty("--samples-y")
      for (const photo of photos) {
        for (const property of ["opacity", "x", "inset", "scale"]) {
          photo.style.removeProperty(`--samples-${property}`)
        }
      }
    }
  }
}

export function SamplesMotion({
  children,
  direction,
}: {
  children: ReactNode
  direction: "ltr" | "rtl"
}) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = track.current
    if (!element) return

    const photos = Array.from(
      element.querySelectorAll<HTMLElement>("[data-samples-photo]")
    )
    const desktop = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)"
    )
    let stop: (() => void) | undefined

    const syncMode = () => {
      stop?.()
      stop = desktop.matches
        ? pinChapters(element, direction)
        : revealOnEntry(photos)
    }

    syncMode()
    desktop.addEventListener("change", syncMode)
    return () => {
      desktop.removeEventListener("change", syncMode)
      stop?.()
    }
  }, [direction])

  return (
    <div ref={track} className="samples-track">
      {children}
    </div>
  )
}
