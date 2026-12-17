import type { CSSProperties } from "react"

import { howItWorksCopy } from "@/content/how-it-works"
import type { Locale } from "@/i18n/routing"

import { HowItWorksMotion } from "./how-it-works-motion"
import "./how-it-works.css"

const desktopDelays = [0, 120, 240, 460, 800]

export function HowItWorks({ locale }: { locale: Locale }) {
  const {
    label,
    heading: [opening, emphasis],
    steps,
  } = howItWorksCopy[locale]
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 })

  return (
    <section
      aria-labelledby="home-process-title"
      className="bg-home-paper py-20 text-start text-home-ink lg:py-32"
    >
      <HowItWorksMotion className="mx-auto max-w-7xl px-6 lg:px-10">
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
          id="home-process-title"
          data-home-reveal="text"
          className="mt-5 max-w-[18ch] text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:max-w-3xl lang-fa:leading-[1.25] lang-fa:font-semibold"
        >
          {opening}{" "}
          <em className="lang-fa:font-normal lang-fa:not-italic">{emphasis}</em>
        </h2>

        <ol
          role="list"
          data-home-reveal="timeline"
          className="home-timeline relative mt-12 grid lg:mt-16 lg:grid-cols-5"
        >
          {steps.map(({ title, description }, index) => (
            <li
              key={title}
              className="home-timeline-step relative grid grid-cols-[auto_1fr] items-start gap-x-4 ps-6 pb-10 last:pb-0 lg:flex lg:flex-col lg:items-center lg:gap-0 lg:px-3 lg:pb-0 lg:text-center"
              style={
                {
                  "--mobile-step-delay": `${index * 400}ms`,
                  "--desktop-step-delay": `${desktopDelays[index]}ms`,
                } as CSSProperties
              }
            >
              <span
                aria-hidden="true"
                className="home-timeline-dot absolute start-0 top-[1.4rem] size-2 rounded-full bg-homa-gold-accent lg:static lg:order-1 lg:mx-auto lg:mt-3"
              />
              <span
                aria-hidden="true"
                className="home-timeline-number font-heading text-[56px] leading-none font-medium text-home-gold-number lang-fa:font-semibold"
              >
                {number.format(index + 1)}
              </span>
              <div className="home-timeline-copy min-w-0 pt-1 lg:order-2 lg:pt-5">
                <h3 className="text-[22px] leading-tight font-medium lang-fa:leading-[1.25] lang-fa:font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-home-ink/75 lang-fa:leading-[1.9]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </HowItWorksMotion>
    </section>
  )
}
