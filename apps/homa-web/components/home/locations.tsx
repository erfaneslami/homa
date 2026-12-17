import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { getLocations } from "@/content/locations"
import { getPathname, type Locale } from "@/i18n/routing"

import { LocationsMotion } from "./locations-motion"
import "./locations.css"

export function Locations({ locale }: { locale: Locale }) {
  const {
    label,
    heading: [opening, emphasis],
    intro,
    plan,
    imageNote,
    places,
  } = getLocations(locale)
  const contact = getPathname({ href: "/contact", locale })

  return (
    <section
      aria-labelledby="home-locations-title"
      className="bg-home-sand py-20 text-start text-home-ink lg:py-32"
    >
      <LocationsMotion
        className="mx-auto max-w-7xl px-6 lg:px-10"
        places={places.map(({ slug, src, alt, position }) => ({
          href: `${contact}?${new URLSearchParams({ location: slug })}#booking`,
          slug,
          src,
          alt,
          position,
        }))}
        header={
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-12">
            <div className="max-w-3xl">
              <p
                data-home-reveal="text"
                className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal"
              >
                <span
                  aria-hidden="true"
                  className="home-draw-line h-px w-10 shrink-0 bg-homa-gold-accent"
                />
                {label}
              </p>
              <h2
                id="home-locations-title"
                data-home-reveal="text"
                className="mt-5 text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
              >
                {opening}{" "}
                <em className="lang-fa:font-normal lang-fa:not-italic">
                  {emphasis}
                </em>
              </h2>
              <p
                data-home-reveal="text"
                className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-home-ink/75 [--reveal-delay:200ms] lang-fa:leading-[1.9]"
              >
                {intro}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-home-ink/75 lang-fa:leading-[1.9]">
                {imageNote}
              </p>
            </div>
            <Link
              data-home-reveal="text"
              href={`${contact}#booking`}
              className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-current/40 underline-offset-6 homa-focus [--reveal-delay:200ms] hover:decoration-current"
            >
              {plan}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 rtl:rotate-180"
              />
            </Link>
          </div>
        }
        rows={places.map(({ slug, src, alt, position, number, name, area }) => (
          <span key={slug} className="home-location-row-content block w-full">
            <span className="relative mb-5 block aspect-[4/3] overflow-hidden bg-home-paper lg:hidden">
              <Image
                src={src}
                alt={alt}
                fill
                loading="lazy"
                sizes="(min-width: 64rem) 1px, calc(100vw - 48px)"
                style={{ objectPosition: position }}
                className="home-location-photo object-cover"
              />
            </span>
            <span className="flex items-baseline gap-4 lg:gap-6">
              <span
                aria-hidden="true"
                className="home-location-number w-[2ch] shrink-0 font-heading text-[28px] leading-none font-medium tabular-nums lang-fa:font-semibold"
              >
                {number}
              </span>
              <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-5 gap-y-2 lg:justify-between">
                <span className="home-location-name font-heading text-[clamp(28px,3.4vw,44px)] leading-none font-medium lang-fa:leading-[1.25] lang-fa:font-semibold">
                  {name}
                </span>
                <span className="text-xs leading-relaxed tracking-[0.2em] text-home-ink/75 uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal">
                  {area}
                </span>
              </span>
            </span>
          </span>
        ))}
      />
    </section>
  )
}
