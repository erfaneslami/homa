import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import { BookingCta } from "@/components/home/booking-cta"
import { Faq } from "@/components/home/faq"
import { FeaturedStory } from "@/components/home/featured-story"
import { Films } from "@/components/home/films"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { Introduction } from "@/components/home/introduction"
import { Locations } from "@/components/home/locations"
import { PackagesPreview } from "@/components/home/packages-preview"
import { Samples } from "@/components/home/samples"
import { Testimonials } from "@/components/home/testimonials"
import { routing } from "@/i18n/routing"

export const metadata = { title: "Homa" }

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <>
      <Hero locale={locale} />
      <Introduction locale={locale} />
      <Samples locale={locale} />
      <FeaturedStory locale={locale} />
      <Films locale={locale} />
      <HowItWorks locale={locale} />
      <Locations locale={locale} />
      <PackagesPreview locale={locale} />
      <Testimonials locale={locale} />
      <Faq locale={locale} />
      <BookingCta locale={locale} />
    </>
  )
}
