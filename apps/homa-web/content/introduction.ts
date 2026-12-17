import { heroPhotos } from "@/content/home"
import type { Locale } from "@/i18n/routing"

export const introductionPhoto = heroPhotos.detail

type IntroductionCopy = {
  label: string
  statement: readonly [opening: string, emphasis: string, closing: string]
  description: string
  link: string
  caption: string
  alt: string
  facts: readonly { value: string; label: string }[]
}

export const introductionCopy = {
  en: {
    label: "About Homa",
    statement: [
      "We photograph weddings the way they are felt:",
      "slowly, honestly,",
      "and without asking anyone to pose.",
    ],
    description:
      "Homa is a small studio for wedding and pre-wedding photography and film. We stay close but quiet, so you can enjoy your day, and we tell the story afterwards in a calm, timeless way.",
    link: "Our story",
    caption: "Shiraz, 2024",
    alt: "A couple stands under golden arches, reflected in the polished floor",
    facts: [
      { value: "120+", label: "weddings" },
      { value: "9", label: "years" },
      { value: "4", label: "countries" },
    ],
  },
  fa: {
    label: "درباره هما",
    statement: [
      "ما عروسی را همان‌طور که حس می‌شود ثبت می‌کنیم:",
      "آرام و صادقانه،",
      "بدون اینکه از کسی بخواهیم ژست بگیرد.",
    ],
    description:
      "هما استودیوی کوچکی برای عکاسی و فیلم‌برداری عروسی و پیش از عروسی است. نزدیک شما می‌مانیم و بی‌سروصدا کار می‌کنیم تا از روزتان لذت ببرید. بعد، داستان آن روز را آرام و به شکلی روایت می‌کنیم که با گذشت زمان تازگی‌اش را حفظ کند.",
    link: "داستان ما",
    caption: "شیراز، ۱۴۰۳",
    alt: "زوجی زیر طاق‌های طلایی ایستاده‌اند و تصویرشان روی کف صیقلی افتاده است",
    facts: [
      { value: "+۱۲۰", label: "عروسی" },
      { value: "۹", label: "سال تجربه" },
      { value: "۴", label: "کشور" },
    ],
  },
} as const satisfies Record<Locale, IntroductionCopy>
