import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { introductionCopy, introductionPhoto } from "@/content/introduction"
import { getPathname, type Locale } from "@/i18n/routing"

import { IntroductionMotion } from "./introduction-motion"

export function Introduction({ locale }: { locale: Locale }) {
  const copy = introductionCopy[locale]
  const [opening, emphasis, closing] = copy.statement
  const about = getPathname({ href: "/about", locale })

  return (
    <section
      id="about"
      aria-labelledby="introduction-label"
      tabIndex={-1}
      className="home-editorial scroll-mt-16 py-20 text-start lg:scroll-mt-20 lg:py-32"
    >
      <IntroductionMotion className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 lg:grid-cols-12 lg:px-10">
        <p
          id="introduction-label"
          data-home-reveal="text"
          className="flex items-center gap-3 self-start text-xs leading-none tracking-[0.2em] uppercase lg:col-span-3 lg:col-start-1 lg:row-start-1 lang-fa:tracking-normal"
        >
          <span
            aria-hidden="true"
            className="home-draw-line h-px w-10 shrink-0 bg-[var(--homa-gold)]"
          />
          {copy.label}
        </p>

        <div className="min-w-0 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:grid lg:grid-cols-subgrid lg:content-start">
          <p
            data-home-reveal="text"
            className="font-heading text-[clamp(26px,3.2vw,46px)] leading-[1.25] font-medium [--reveal-delay:100ms] lg:col-span-full lang-fa:font-semibold"
          >
            {opening}{" "}
            <em className="lang-fa:text-homa-editorial-ink/75 lang-fa:not-italic">
              {emphasis}
            </em>{" "}
            {closing}
          </p>
          <p
            data-home-reveal="text"
            className="mt-8 text-lg leading-[1.7] text-homa-editorial-ink/75 [--reveal-delay:200ms] lg:col-span-5 lg:mt-10 lang-fa:leading-[1.9]"
          >
            {copy.description}
          </p>
          <div
            data-home-reveal="text"
            className="mt-3 [--reveal-delay:300ms] lg:col-span-full"
          >
            <Link
              href={about}
              className="group/about inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-homa-editorial-ink/40 underline-offset-6 homa-focus"
            >
              {copy.link}
              <span
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover/about:translate-x-1 rtl:motion-safe:group-hover/about:-translate-x-1"
              >
                <ArrowRight className="size-4 rtl:rotate-180" />
              </span>
            </Link>
          </div>
        </div>

        <figure
          data-home-reveal="intro-media"
          className="mt-4 w-3/5 justify-self-end lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:mt-[60px] lg:w-full lg:justify-self-start"
        >
          <div className="relative aspect-[3/4] bg-[var(--editorial-photo)]">
            <div className="home-photo-curtain absolute inset-0 overflow-hidden">
              <Image
                src={introductionPhoto}
                alt={copy.alt}
                fill
                loading="lazy"
                sizes="(min-width: 80rem) 282px, (min-width: 64rem) calc(25vw - 38px), calc(60vw - 29px)"
                className="home-photo-image object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-3 font-heading text-[15px] text-homa-editorial-ink/75 italic lang-fa:not-italic">
            {copy.caption}
          </figcaption>
        </figure>

        <dl
          data-home-reveal="text"
          className="mt-6 grid grid-cols-3 gap-3 border-bs border-homa-editorial-ink/10 pt-6 [--reveal-delay:400ms] sm:gap-6 lg:col-span-full lg:mt-14"
        >
          {copy.facts.map(({ label, value }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1">
              <dt className="order-last text-[13px] text-homa-editorial-ink/75">
                {label}
              </dt>
              <dd className="font-heading text-[32px] leading-none font-medium lang-fa:font-semibold">
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </IntroductionMotion>
    </section>
  )
}
