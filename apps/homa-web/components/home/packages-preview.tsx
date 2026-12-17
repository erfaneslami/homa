import { ArrowRightIcon, CheckIcon } from "lucide-react"
import Link from "next/link"
import type { CSSProperties } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { packagesCopy, packageSlugs } from "@/content/packages-preview"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

import { EditorialReveal } from "./editorial-reveal"

export function PackagesPreview({ locale }: { locale: Locale }) {
  const copy = packagesCopy[locale]
  const [opening, emphasis] = copy.heading
  const contact = getPathname({ href: "/contact", locale })

  return (
    <section
      id="packages"
      aria-labelledby="home-packages-title"
      tabIndex={-1}
      className="scroll-mt-16 bg-home-paper py-20 text-start text-home-ink lg:scroll-mt-20 lg:py-32"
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
          {copy.label}
        </p>
        <h2
          id="home-packages-title"
          data-home-reveal="text"
          className="mt-5 text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
        >
          {opening}{" "}
          <em className="lang-fa:font-normal lang-fa:not-italic">{emphasis}</em>
        </h2>
        <p
          data-home-reveal="text"
          className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-home-ink/75 [--reveal-delay:200ms] lang-fa:leading-[1.9]"
        >
          {copy.description}
        </p>

        <ul role="list" className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-3">
          {packageSlugs.map((slug, index) => {
            const plan = copy.packages[slug]
            const featured = slug === "signature"

            return (
              <li
                key={slug}
                data-home-reveal="text"
                style={
                  { "--reveal-delay": `${index * 100}ms` } as CSSProperties
                }
                className="relative flex min-w-0 flex-col border border-home-line p-10 hover:border-home-ink/40"
              >
                {featured && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-px -top-px h-0.5 bg-homa-gold-accent"
                    />
                    <p className="absolute start-10 top-4 text-xs leading-none tracking-[0.2em] text-home-ink/75 uppercase lang-fa:tracking-normal">
                      {copy.mostChosen}
                    </p>
                  </>
                )}
                <h3 className="text-[30px] leading-tight font-medium lang-fa:leading-[1.25] lang-fa:font-semibold">
                  {plan.name}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-home-ink/75 lg:min-h-[3lh] lang-fa:leading-[1.9]">
                  {plan.description}
                </p>

                <Separator aria-hidden="true" className="my-6 bg-home-line" />
                <ul
                  role="list"
                  className="flex flex-col gap-3 text-base leading-relaxed lang-fa:leading-[1.9]"
                >
                  {plan.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckIcon
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="mt-1.5 size-4 shrink-0 text-homa-gold-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={`${contact}?${new URLSearchParams({ package: slug })}#booking`}
                    prefetch={false}
                    aria-label={`${copy.requestPrice} · ${plan.name}`}
                    className={cn(
                      buttonVariants({
                        variant: featured ? "default" : "outline",
                        size: "lg",
                      }),
                      "h-12 w-full rounded-none shadow-none homa-focus transition-none focus-visible:border-home-ink focus-visible:ring-0 active:not-aria-[haspopup]:translate-y-0",
                      featured
                        ? "bg-home-ink text-home-paper hover:bg-home-ink/90"
                        : "border-home-ink/40 bg-transparent text-home-ink hover:bg-home-ink/5 hover:text-home-ink dark:border-home-ink/40 dark:bg-transparent dark:hover:bg-home-ink/5"
                    )}
                  >
                    {copy.requestPrice}
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-6 flex justify-center lg:mt-8">
          <Link
            data-home-reveal="text"
            href={getPathname({ href: "/packages", locale })}
            className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-current/40 underline-offset-6 homa-focus hover:decoration-current"
          >
            {copy.compare}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 rtl:rotate-180"
            />
          </Link>
        </div>
      </EditorialReveal>
    </section>
  )
}
