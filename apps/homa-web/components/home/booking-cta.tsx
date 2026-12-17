import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { bookingCopy, bookingWhatsAppUrl } from "@/content/booking-cta"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

import { EditorialReveal } from "./editorial-reveal"
import "./booking-cta.css"

export function BookingCta({ locale }: { locale: Locale }) {
  const copy = bookingCopy[locale]
  const [opening, emphasis] = copy.heading
  const booking = `${getPathname({ href: "/contact", locale })}#booking`

  return (
    <section
      id="booking"
      aria-labelledby="home-booking-title"
      tabIndex={-1}
      className="relative isolate scroll-mt-16 overflow-clip bg-home-sand py-20 text-center text-home-ink lg:scroll-mt-20 lg:py-32"
    >
      <EditorialReveal className="mx-auto max-w-7xl px-6 lg:px-10">
        <svg
          aria-hidden="true"
          focusable="false"
          data-home-reveal="booking-arch"
          viewBox="0 0 420 550"
          className="home-booking-arch pointer-events-none absolute start-1/2 -bottom-8 -z-10 h-auto w-[260px] -translate-x-1/2 fill-none stroke-homa-gold-accent lg:-bottom-20 lg:w-[420px] rtl:translate-x-1/2"
        >
          <path
            d="M1 549V210a209 209 0 0 1 418 0v339"
            pathLength="1"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <p
          data-home-reveal="text"
          className="flex items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal"
        >
          <span
            aria-hidden="true"
            className="home-draw-line h-px w-10 shrink-0 bg-homa-gold-accent"
          />
          {copy.label}
        </p>
        <h2
          id="home-booking-title"
          data-home-reveal="text"
          className="mx-auto mt-5 text-[clamp(48px,7vw,104px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
        >
          {opening}{" "}
          <em className="lang-fa:font-normal lang-fa:not-italic">{emphasis}</em>
        </h2>
        <p
          data-home-reveal="text"
          className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-balance text-home-ink/75 [--reveal-delay:200ms] lang-fa:leading-[1.9]"
        >
          {copy.description}
        </p>
        <div
          data-home-reveal="text"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 [--reveal-delay:300ms]"
        >
          <Link
            href={booking}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-13 rounded-none bg-home-ink px-6 text-home-paper shadow-none homa-focus transition-none hover:bg-home-ink/90 focus-visible:border-home-ink focus-visible:ring-0 active:not-aria-[haspopup]:translate-y-0"
            )}
          >
            {copy.checkDate}
          </Link>
          <a
            href={bookingWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm underline decoration-current/40 underline-offset-6 homa-focus hover:decoration-current"
          >
            {copy.whatsApp}
          </a>
        </div>
      </EditorialReveal>
    </section>
  )
}
