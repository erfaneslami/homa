"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type CSSProperties, type ReactNode } from "react"

import { useHomeReveal } from "./use-home-reveal"

type Place = {
  slug: string
  href: string
  src: string
  alt: string
  position: string
}

type Preview = {
  hovered: number | null
  focused: number | null
  displayed: number
  requested: number[]
  loaded: number[]
}

function showReadyPreview(preview: Preview) {
  const index = preview.hovered ?? preview.focused ?? 0

  return {
    ...preview,
    displayed: preview.loaded.includes(index) ? index : preview.displayed,
    requested: preview.requested.includes(index)
      ? preview.requested
      : [...preview.requested, index],
  }
}

export function LocationsMotion({
  className,
  header,
  places,
  rows,
}: {
  className: string
  header: ReactNode
  places: readonly Place[]
  rows: readonly ReactNode[]
}) {
  const root = useHomeReveal("-10% 0px")
  const [preview, setPreview] = useState<Preview>({
    hovered: null,
    focused: null,
    displayed: 0,
    requested: [0],
    loaded: [],
  })
  const active = preview.hovered ?? preview.focused

  function select(kind: "hovered" | "focused", index: number | null) {
    setPreview((current) =>
      current[kind] === index
        ? current
        : showReadyPreview({ ...current, [kind]: index })
    )
  }

  function markLoaded(index: number) {
    // Keep the displayed image underneath the pending image until the new one loads.
    setPreview((current) =>
      current.loaded.includes(index)
        ? current
        : showReadyPreview({ ...current, loaded: [...current.loaded, index] })
    )
  }

  return (
    <div ref={root} className={className}>
      {header}
      <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        <ul
          role="list"
          className="border-t border-home-line lg:col-span-6"
          onPointerLeave={() => select("hovered", null)}
        >
          {places.map(({ href, slug }, index) => (
            <li
              key={slug}
              data-home-reveal="location-row"
              style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
              className="home-location-row border-b border-home-line"
            >
              <Link
                href={href}
                prefetch={false}
                data-location={slug}
                data-active={active === index || undefined}
                data-muted={(active !== null && active !== index) || undefined}
                className="flex min-h-11 w-full items-center py-6 homa-focus lg:min-h-32 lg:py-4"
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    matchMedia("(min-width: 64rem) and (hover: hover)").matches
                  )
                    select("hovered", index)
                }}
                onFocus={() => {
                  if (matchMedia("(min-width: 64rem)").matches)
                    select("focused", index)
                }}
                onBlur={() => select("focused", null)}
              >
                {rows[index]}
              </Link>
            </li>
          ))}
        </ul>

        <div
          data-home-reveal="location-frame"
          className="sticky top-24 col-span-5 col-start-8 hidden self-start lg:block"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-home-paper">
            <div className="home-location-curtain absolute inset-0 overflow-hidden">
              <div className="home-location-settle absolute inset-0">
                {preview.requested.map((index) => {
                  const { slug, src, alt, position } = places[index]
                  const visible = index === preview.displayed

                  return (
                    <div
                      key={slug}
                      data-preview-photo={slug}
                      data-visible={visible || undefined}
                      aria-hidden={!visible || undefined}
                      className="home-location-layer absolute inset-0"
                    >
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 80rem) 486px, (min-width: 64rem) calc(41.67vw - 47.33px), 1px"
                        style={{ objectPosition: position }}
                        className="home-location-photo object-cover"
                        onLoad={() => markLoaded(index)}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
