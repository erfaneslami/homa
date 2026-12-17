import Image from "next/image"
import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import {
  featuredStoryCopy,
  featuredStoryPhotos,
} from "@/content/featured-story"
import { routing } from "@/i18n/routing"

type StoryPageProps = PageProps<"/[locale]/stories/niloofar-and-erfan">

export async function generateMetadata({ params }: StoryPageProps) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  const copy = featuredStoryCopy[locale]
  return {
    title: `${copy.names.join(" ")} · Homa`,
    description: copy.description,
  }
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const copy = featuredStoryCopy[locale]
  const [opening, emphasis] = copy.names

  return (
    <article className="home-editorial px-6 py-20 text-start lg:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium lang-fa:leading-[1.25] lang-fa:font-semibold">
          {opening}{" "}
          <em className="lang-fa:text-homa-editorial-ink/75 lang-fa:not-italic">
            {emphasis}
          </em>
        </h1>
        <p className="mt-6 max-w-prose text-lg leading-[1.7] text-homa-editorial-ink/75 lang-fa:leading-[1.9]">
          {copy.description}
        </p>
        <div className="relative mt-10 aspect-[4/5] bg-[var(--editorial-photo)]">
          <Image
            src={featuredStoryPhotos.portrait}
            alt={copy.alt.portrait}
            fill
            loading="eager"
            sizes="(min-width: 51rem) 768px, calc(100vw - 48px)"
            className="object-cover"
          />
        </div>
      </div>
    </article>
  )
}
