import { ArrowRightIcon, PlayIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"

import { getFilms } from "@/content/films"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

import { FilmDialog, FilmsReveal } from "./films-motion"
import "./films.css"

export function Films({ locale }: { locale: Locale }) {
  const copy = getFilms(locale)
  const [opening, emphasis] = copy.heading

  return (
    <section
      id="films"
      aria-labelledby="home-films-title"
      tabIndex={-1}
      className="scroll-mt-16 bg-surface-deep py-20 text-start text-on-deep lg:scroll-mt-20 lg:py-32"
    >
      <FilmsReveal className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-12">
          <div>
            <p
              data-home-reveal="text"
              className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal"
            >
              <span
                aria-hidden="true"
                className="home-draw-line h-px w-10 shrink-0 bg-homa-gold-accent"
              />
              {copy.label}
            </p>
            <h2
              id="home-films-title"
              data-home-reveal="text"
              className="mt-5 text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
            >
              {opening}{" "}
              <em className="lang-fa:font-normal lang-fa:not-italic">
                {emphasis}
              </em>
            </h2>
          </div>
          <Link
            data-home-reveal="text"
            href={getPathname({ href: "/films", locale })}
            className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-current/40 underline-offset-6 homa-focus [--reveal-delay:200ms] hover:decoration-current"
          >
            {copy.allFilms}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 rtl:rotate-180"
            />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          {copy.films.map((film, index) => {
            const lead = index === 0

            return (
              <li
                key={film.id}
                data-home-reveal="film-card"
                style={
                  { "--reveal-delay": `${index * 150}ms` } as CSSProperties
                }
                className={cn(
                  "min-w-0",
                  lead ? "lg:col-span-8 lg:row-span-2" : "lg:col-span-4"
                )}
              >
                <FilmDialog
                  title={film.title}
                  source={film.source}
                  poster={film.thumbnail}
                  openLabel={`${copy.open} · ${film.title}`}
                  closeLabel={copy.close}
                  sampleLabel={film.isSample ? copy.sample : undefined}
                >
                  <span className="relative block aspect-video overflow-hidden bg-on-deep/10">
                    <span className="film-curtain absolute inset-0 overflow-hidden">
                      <span className="film-image-settle absolute inset-0">
                        <Image
                          src={film.thumbnail}
                          alt={film.alt}
                          fill
                          loading="lazy"
                          sizes={
                            lead
                              ? "(min-width: 80rem) 792px, (min-width: 64rem) calc(66.67vw - 61.33px), calc(100vw - 48px)"
                              : "(min-width: 80rem) 384px, (min-width: 64rem) calc(33.33vw - 42.67px), calc(100vw - 48px)"
                          }
                          style={{ objectPosition: film.position }}
                          className="film-thumbnail object-cover"
                        />
                      </span>
                    </span>
                    <span className="film-play-position pointer-events-none absolute inset-0 grid place-items-center">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "film-play-ring grid place-items-center rounded-full border border-current text-homa-ivory outline outline-surface-deep",
                          lead ? "size-16" : "size-12"
                        )}
                      >
                        <PlayIcon
                          className="col-start-1 row-start-1 size-5 text-surface-deep"
                          strokeWidth={3}
                        />
                        <PlayIcon
                          className="col-start-1 row-start-1 size-5"
                          strokeWidth={1}
                        />
                      </span>
                    </span>
                  </span>
                  <span className="film-caption mt-4 block">
                    <span className="block font-heading text-[22px] leading-tight font-medium lang-fa:leading-[1.25] lang-fa:font-semibold">
                      {film.title}
                    </span>
                    <span className="mt-1 block text-xs tracking-[0.2em] text-on-deep/75 uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal">
                      {copy.category} · <bdi dir="ltr">{film.duration}</bdi>
                    </span>
                  </span>
                </FilmDialog>
              </li>
            )
          })}
        </ul>
      </FilmsReveal>
    </section>
  )
}
