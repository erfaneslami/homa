import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { heroCopy, heroPhotos } from "@/content/home"
import { getPathname, type Locale } from "@/i18n/routing"

import { HeroMotion } from "./hero-motion"

export function Hero({ locale }: { locale: Locale }) {
  const copy = heroCopy[locale]
  const booking = `${getPathname({ href: "/contact", locale })}#booking`
  const portfolio = getPathname({ href: "/portfolio", locale })

  return (
    <section
      aria-labelledby="hero-title"
      className="homa-hero border-b border-homa-hero-text/10 bg-homa-hero-surface text-homa-hero-text"
    >
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem-1px)] max-w-7xl content-center gap-12 px-6 py-12 lg:min-h-[calc(100svh-5rem-1px)] lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-10 lg:pt-12 lg:pb-20">
        <div className="min-w-0 lg:col-span-6">
          <div className="homa-hero-label flex items-center gap-3 text-xs font-medium">
            <span
              aria-hidden="true"
              className="homa-hero-label-line h-px w-10 shrink-0"
            />
            <span className="homa-hero-label-copy">{copy.label}</span>
          </div>

          <h1 id="hero-title" className="homa-hero-title mt-5 font-heading">
            {copy.headline.map((line, index) => {
              const Line = index === 0 ? "span" : "em"
              return (
                <span key={line} className="homa-hero-title-mask">
                  {index > 0 && " "}
                  <Line className="homa-hero-title-line">{line}</Line>
                </span>
              )
            })}
          </h1>

          <p className="homa-hero-description homa-hero-enter mt-6 max-w-[420px] text-lg text-homa-hero-text/75">
            {copy.description}
          </p>

          <div className="homa-hero-actions homa-hero-enter mt-8 flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-7">
            <Link
              href={booking}
              className={buttonVariants({
                size: "lg",
                className:
                  "homa-hero-primary h-13 w-full rounded-none px-6 homa-focus lg:w-auto",
              })}
            >
              {copy.booking}
            </Link>
            <Link
              href={portfolio}
              className="group/work inline-flex h-13 w-full items-center justify-center gap-2 text-sm font-medium underline decoration-homa-hero-text/35 underline-offset-6 homa-focus lg:w-auto"
            >
              {copy.portfolio}
              <span aria-hidden="true" className="homa-hero-arrow">
                <ArrowRight className="size-4 rtl:rotate-180" />
              </span>
            </Link>
          </div>

          <ul
            role="list"
            className="homa-hero-facts homa-hero-enter mt-8 grid gap-2 border-t border-homa-hero-text/10 pt-4 text-xs leading-relaxed text-homa-hero-text/75 min-[22rem]:grid-cols-3 lg:max-w-[420px]"
          >
            {copy.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto w-[86%] lg:col-span-6 lg:w-[calc(100%-3.5rem)] lg:max-w-[27rem]">
          <HeroMotion>
            <div
              aria-hidden="true"
              className="homa-hero-frame absolute inset-y-0 start-4 -end-4 hidden lg:block"
            />
            <div className="homa-hero-portrait relative aspect-[4/5]">
              <div className="homa-hero-curtain absolute inset-0">
                <div className="homa-hero-crop relative size-full overflow-hidden">
                  <Image
                    src={heroPhotos.portrait}
                    alt={copy.alt.portrait}
                    fill
                    preload
                    sizes="(min-width: 70rem) 27rem, (min-width: 64rem) calc(50vw - 7.25rem), calc(86vw - 2.58rem)"
                    className="homa-hero-image object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="homa-hero-detail absolute -end-6 -bottom-3 hidden aspect-square w-[35%] border-[6px] border-homa-hero-surface lg:block">
              <Image
                src={heroPhotos.detail}
                alt={copy.alt.detail}
                fill
                loading="lazy"
                sizes="(min-width: 70rem) 140px, (min-width: 64rem) calc(17.5vw - 3.29rem), 1px"
                className="object-cover object-[50%_65%]"
              />
            </div>

            <div className="absolute -end-9 top-1/4 hidden lg:block">
              <span className="homa-hero-index block text-[11px] whitespace-nowrap">
                {copy.selectedWork}
              </span>
            </div>
          </HeroMotion>
          <figcaption className="homa-hero-caption mt-5 font-heading text-base lg:mt-7">
            {copy.caption}
          </figcaption>
        </figure>

        <div
          aria-hidden="true"
          className="hidden flex-col items-center gap-2 lg:absolute lg:start-10 lg:bottom-4 lg:flex"
        >
          <span className="text-[11px]">{copy.scroll}</span>
          <span className="homa-hero-scroll-track relative block h-10 w-px overflow-hidden" />
        </div>
      </div>
    </section>
  )
}
