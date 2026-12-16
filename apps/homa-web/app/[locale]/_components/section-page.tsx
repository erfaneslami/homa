import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"

import { navigation } from "@/content/navigation"
import { routing } from "@/i18n/routing"

type Section = (typeof navigation)[number]["slug"]
type SectionPageProps = { params: Promise<{ locale: string }> }

export function createSectionPage(section: Section) {
  async function getTitle(params: SectionPageProps["params"]) {
    const { locale } = await params
    const item = navigation.find(({ slug }) => slug === section)

    if (!item || !hasLocale(routing.locales, locale)) notFound()

    return item.label[locale]
  }

  async function generateMetadata({ params }: SectionPageProps) {
    return { title: `${await getTitle(params)} · Homa` }
  }

  async function SectionPage({ params }: SectionPageProps) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <h1 className="text-5xl font-medium">{await getTitle(params)}</h1>
      </div>
    )
  }

  return { SectionPage, generateMetadata }
}
