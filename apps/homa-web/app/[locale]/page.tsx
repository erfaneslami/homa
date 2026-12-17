import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import { Hero } from "@/components/home/hero"
import { routing } from "@/i18n/routing"

export const metadata = { title: "Homa" }

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return <Hero locale={locale} />
}
