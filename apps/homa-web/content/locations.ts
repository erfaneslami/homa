import type { Locale } from "@/i18n/routing"

const places = [
  { slug: "eram-garden", position: "50% 50%" },
  { slug: "nasir-al-molk-mosque", position: "50% 55%" },
  { slug: "persepolis", position: "50% 50%" },
  { slug: "maharloo-lake", position: "50% 50%" },
  { slug: "karim-khan-citadel", position: "50% 50%" },
] as const

type PlaceSlug = (typeof places)[number]["slug"]
type LocationCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  intro: string
  plan: string
  imageNote: string
  places: Record<PlaceSlug, { name: string; area: string; alt: string }>
}

const copy = {
  en: {
    label: "Pre-wedding locations",
    heading: ["Places that", "hold your story."],
    intro:
      "From quiet gardens to open water, find a setting that feels like you.",
    plan: "Plan your shoot",
    imageNote: "Generated illustrations of the locations.",
    places: {
      "eram-garden": {
        name: "Eram Garden",
        area: "Shiraz",
        alt: "A pavilion and tall cypresses reflected in a garden pool.",
      },
      "nasir-al-molk-mosque": {
        name: "Nasir al-Molk Mosque",
        area: "Shiraz",
        alt: "Colored light from stained-glass windows falls across the prayer hall carpet.",
      },
      persepolis: {
        name: "Persepolis",
        area: "Shiraz area",
        alt: "A stone gateway and ancient columns stand against a dry mountain landscape.",
      },
      "maharloo-lake": {
        name: "Maharloo Lake",
        area: "Shiraz area",
        alt: "Pink salt water and a pale shoreline stretch toward distant mountains.",
      },
      "karim-khan-citadel": {
        name: "Karim Khan Citadel",
        area: "Shiraz",
        alt: "A round brick tower rises at the corner of the fortress wall.",
      },
    },
  },
  fa: {
    label: "لوکیشن‌های پیش از عروسی",
    heading: ["جاهایی که", "داستان شما را نگه می‌دارند."],
    intro:
      "از باغ‌های آرام تا کنار دریاچه، جایی را پیدا کنید که به حال‌وهوای شما نزدیک باشد.",
    plan: "برنامه‌ریزی برای عکاسی",
    imageNote: "تصاویر نمونه و بازآفرینی‌شده از لوکیشن‌ها.",
    places: {
      "eram-garden": {
        name: "باغ ارم",
        area: "شیراز",
        alt: "تصویر عمارت و سروهای بلند در حوض باغ افتاده است.",
      },
      "nasir-al-molk-mosque": {
        name: "مسجد نصیرالملک",
        area: "شیراز",
        alt: "نور رنگی از پنجره‌های شیشه‌رنگی روی فرش شبستان افتاده است.",
      },
      persepolis: {
        name: "تخت جمشید",
        area: "اطراف شیراز",
        alt: "دروازه‌ای سنگی و ستون‌های باستانی در دامنهٔ کوه‌های خشک دیده می‌شوند.",
      },
      "maharloo-lake": {
        name: "دریاچه مهارلو",
        area: "اطراف شیراز",
        alt: "آب صورتی دریاچه و ساحل نمکی تا کوه‌های دوردست کشیده شده‌اند.",
      },
      "karim-khan-citadel": {
        name: "ارگ کریم‌خان",
        area: "شیراز",
        alt: "برجی گرد و آجری در گوشهٔ دیوار ارگ دیده می‌شود.",
      },
    },
  },
} as const satisfies Record<Locale, LocationCopy>

export function getLocations(locale: Locale) {
  const content = copy[locale]
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 })

  return {
    ...content,
    places: places.map(({ slug, position }, index) => ({
      ...content.places[slug],
      slug,
      position,
      number: number.format(index + 1),
      src: `/images/home/locations/${slug}.webp`,
    })),
  }
}
