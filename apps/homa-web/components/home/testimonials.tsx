import type { CSSProperties } from "react"

import { Separator } from "@/components/ui/separator"
import { testimonials } from "@/content/testimonials"
import type { Locale } from "@/i18n/routing"

import { EditorialReveal } from "./editorial-reveal"

export function Testimonials({ locale }: { locale: Locale }) {
  const {
    label,
    heading: [opening, emphasis],
    sampleNotice,
    weddingLocation,
    quotes,
  } = testimonials.copy[locale]

  return (
    <section
      aria-labelledby="home-testimonials-title"
      className="bg-home-sand py-20 text-start text-home-ink lg:py-32"
    >
      <EditorialReveal className="mx-auto max-w-7xl px-6 lg:px-10">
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
          id="home-testimonials-title"
          data-home-reveal="text"
          className="mt-5 text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
        >
          {opening}{" "}
          <em className="lang-fa:font-normal lang-fa:not-italic">{emphasis}</em>
        </h2>
        {testimonials.isSample && (
          <p
            data-home-reveal="text"
            className="mt-4 text-xs leading-relaxed text-home-ink/75 [--reveal-delay:200ms] lang-fa:leading-[1.9]"
          >
            {sampleNotice}
          </p>
        )}

        <ul
          role="list"
          className="mt-10 grid items-start gap-x-8 gap-y-12 lg:mt-12 lg:grid-cols-3"
        >
          {quotes.map(({ quote, couple }, index) => (
            <li
              key={couple}
              data-home-reveal="text"
              style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
              className="lg:nth-2:mt-12 lg:nth-3:mt-4"
            >
              <figure>
                <span
                  aria-hidden="true"
                  className="block h-12 font-[family-name:var(--font-newsreader)] text-[76px] leading-none font-light text-homa-gold-accent"
                >
                  “
                </span>
                <blockquote className="mt-2 font-heading text-[22px] leading-[1.5] italic lang-fa:leading-[1.9] lang-fa:not-italic">
                  <p>{quote}</p>
                </blockquote>
                <figcaption className="mt-6">
                  <Separator aria-hidden="true" className="mb-4 bg-home-line" />
                  <p className="text-sm font-medium">{couple}</p>
                  <p className="mt-1 text-xs tracking-[0.2em] text-home-ink/75 uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal">
                    {weddingLocation}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </EditorialReveal>
    </section>
  )
}
