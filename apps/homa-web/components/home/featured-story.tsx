import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import {
  featuredStoryCopy,
  featuredStoryPath,
  featuredStoryPhotos,
} from "@/content/featured-story"
import { getPathname, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

import { FeaturedStoryMotion } from "./featured-story-motion"

export function FeaturedStory({ locale }: { locale: Locale }) {
  const copy = featuredStoryCopy[locale]
  const [opening, emphasis] = copy.names
  const story = getPathname({ href: featuredStoryPath, locale })
  const films = getPathname({ href: "/films", locale })

  return (
    <section
      id="featured-story"
      aria-labelledby="featured-story-title"
      tabIndex={-1}
      className="home-editorial home-editorial-featured scroll-mt-16 py-20 text-start lg:scroll-mt-20 lg:py-32"
    >
      <FeaturedStoryMotion className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 lg:grid-cols-12 lg:px-10">
        <figure
          data-home-reveal="story-media"
          className="relative [--curtain-duration:1s] [--photo-duration:1.4s] [--photo-scale:1.12] lg:col-span-7"
        >
          <div className="relative aspect-[4/5] bg-[var(--editorial-photo)]">
            <div className="home-photo-curtain absolute inset-0 overflow-hidden">
              <Image
                src={featuredStoryPhotos.portrait}
                alt={copy.alt.portrait}
                fill
                loading="lazy"
                sizes="(min-width: 80rem) 690px, (min-width: 64rem) calc(58.33vw - 57px), calc(100vw - 48px)"
                className="home-photo-image object-cover"
              />
            </div>
          </div>
          <div
            data-story-parallax=""
            className="absolute -end-6 -bottom-6 hidden aspect-square w-[30%] translate-y-[var(--story-detail-y,0px)] border-[6px] border-[var(--editorial-surface)] bg-[var(--editorial-surface)] lg:block"
          >
            <Image
              src={featuredStoryPhotos.detail}
              alt={copy.alt.detail}
              fill
              loading="lazy"
              sizes="(min-width: 80rem) 195px, (min-width: 64rem) calc(17.5vw - 29px), 1px"
              className="object-cover"
            />
          </div>
        </figure>

        <div className="mt-4 min-w-0 lg:col-span-4 lg:col-start-9 lg:mt-0">
          <p
            data-home-reveal="text"
            className="flex items-center gap-3 text-xs leading-none tracking-[0.2em] uppercase lang-fa:tracking-normal"
          >
            <span
              aria-hidden="true"
              className="home-draw-line h-px w-10 shrink-0 bg-[var(--homa-gold)]"
            />
            {copy.label}
          </p>
          <h2
            id="featured-story-title"
            data-home-reveal="text"
            className="mt-5 font-heading text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
          >
            {opening}{" "}
            <em className="lang-fa:text-homa-editorial-ink/75 lang-fa:not-italic">
              {emphasis}
            </em>
          </h2>
          <div
            data-home-reveal="text"
            className="relative mt-6 [--reveal-delay:200ms]"
          >
            <span
              aria-hidden="true"
              className="home-draw-line absolute inset-x-0 top-0 h-px bg-homa-editorial-ink/10"
            />
            <span
              aria-hidden="true"
              className="home-draw-line absolute inset-x-0 bottom-0 h-px bg-homa-editorial-ink/10"
            />
            <dl className="grid grid-cols-3 gap-x-3 py-4">
              {copy.details.map(({ label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="text-[11px] tracking-[0.15em] uppercase lang-fa:tracking-normal">
                    {label}
                  </dt>
                  <dd className="mt-1 font-heading text-[17px] leading-tight lang-fa:leading-[1.25]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p
            data-home-reveal="text"
            className="mt-6 text-lg leading-[1.7] text-homa-editorial-ink/75 [--reveal-delay:300ms] lang-fa:leading-[1.9]"
          >
            {copy.description}
          </p>
          <div
            data-home-reveal="text"
            className="mt-7 flex flex-col gap-2 [--reveal-delay:400ms] lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-5"
          >
            <Link
              href={story}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-[52px] w-full rounded-none bg-homa-editorial-ink px-5 text-homa-editorial-paper homa-focus transition-colors hover:bg-homa-editorial-ink/90 focus-visible:outline-homa-editorial-ink lg:w-auto"
              )}
            >
              {copy.storyLink}
            </Link>
            <Link
              href={films}
              className="inline-flex min-h-11 w-full items-center justify-center text-sm font-medium underline decoration-homa-editorial-ink/40 underline-offset-6 homa-focus lg:w-auto"
            >
              {copy.filmLink}
            </Link>
          </div>
        </div>
      </FeaturedStoryMotion>
    </section>
  )
}
