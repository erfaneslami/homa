import type { Locale } from "@/i18n/routing"

export const heroPhotos = {
  portrait: "/images/home/a_increase_the_resolut.webp",
  detail: "/images/home/b_increase_the_resolut%20(1).webp",
} as const

type HeroCopy = {
  label: string
  headline: readonly [opening: string, ...emphasis: string[]]
  description: string
  booking: string
  portfolio: string
  facts: readonly [string, string, string]
  selectedWork: string
  caption: string
  scroll: string
  alt: Record<keyof typeof heroPhotos, string>
}

export const heroCopy = {
  en: {
    label: "Wedding & Pre-Wedding · Photography and Film",
    headline: ["Your story,", "quietly told."],
    description:
      "Honest, unhurried photography and films for the day you marry and the days before it.",
    booking: "Check your date",
    portfolio: "View our work",
    facts: ["Based in Shiraz", "Travelling worldwide", "Since 2016"],
    selectedWork: "Selected work · 2026",
    caption: "Niloofar & Erfan · Shiraz",
    scroll: "Scroll",
    alt: {
      portrait:
        "A bride rests her hand on the groom’s cheek as they lean close",
      detail:
        "A couple silhouetted under golden arches and reflected in the floor",
    },
  },
  fa: {
    label: "عکاسی و فیلم‌برداری عروسی و پیش از عروسی",
    headline: ["داستان شما،", "آرام و بی‌صدا", "روایت می‌شود."],
    description:
      "عکس‌ها و فیلم‌هایی صمیمی و بی‌شتاب از روز عروسی‌تان و روزهای پیش از آن.",
    booking: "بررسی تاریخ عروسی",
    portfolio: "دیدن نمونه‌کارها",
    facts: ["مستقر در شیراز", "همراه شما در سراسر جهان", "از سال ۲۰۱۶"],
    selectedWork: "گزیدهٔ آثار · ۲۰۲۶",
    caption: "نیلوفر و عرفان · شیراز",
    scroll: "پیمایش",
    alt: {
      portrait: "عروس دستش را روی گونهٔ داماد گذاشته و به او نزدیک شده است",
      detail: "سایه‌نمای عروس و داماد زیر طاق‌های طلایی و بازتابشان روی کف",
    },
  },
} as const satisfies Record<Locale, HeroCopy>
