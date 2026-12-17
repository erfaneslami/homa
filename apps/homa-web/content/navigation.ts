import type { Locale } from "@/i18n/routing"

export const navigation = [
  {
    slug: "portfolio",
    homeSection: "samples",
    label: { en: "Portfolio", fa: "نمونه کارها" },
  },
  {
    slug: "stories",
    homeSection: "featured-story",
    label: { en: "Stories", fa: "داستان‌ها" },
  },
  {
    slug: "films",
    homeSection: "films",
    label: { en: "Films", fa: "فیلم‌ها" },
  },
  {
    slug: "packages",
    homeSection: "packages",
    label: { en: "Packages", fa: "پکیج‌ها" },
  },
  {
    slug: "about",
    homeSection: "about",
    label: { en: "About", fa: "درباره ما" },
  },
  {
    slug: "contact",
    homeSection: "booking",
    label: { en: "Contact", fa: "تماس" },
  },
] as const satisfies readonly {
  slug: string
  homeSection: string
  label: Record<Locale, string>
}[]

export const brandName = "HOMA"

export const languages = {
  en: { abbreviation: "EN", name: "English" },
  fa: { abbreviation: "FA", name: "فارسی" },
} as const satisfies Record<Locale, { abbreviation: string; name: string }>

export const headerCopy = {
  en: {
    home: "Homa home",
    main: "Main",
    menu: "Main menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skip: "Skip to content",
    studio: "Wedding & Pre-wedding Photography and Film",
  },
  fa: {
    home: "صفحهٔ اصلی هما",
    main: "ناوبری اصلی",
    menu: "منوی اصلی",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    language: "زبان",
    skip: "رفتن به محتوا",
    studio: "عکاسی و فیلم‌برداری عروسی و پیش از عروسی",
  },
} as const
