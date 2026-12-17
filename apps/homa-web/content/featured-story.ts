import type { Locale } from "@/i18n/routing"

export const featuredStoryPath = "/stories/niloofar-and-erfan"

export const featuredStoryPhotos = {
  portrait: "/images/home/niloofar-erfan-veil.webp",
  detail: "/images/home/niloofar-erfan-ring.webp",
} as const

type FeaturedStoryCopy = {
  label: string
  names: readonly [opening: string, emphasis: string]
  details: readonly { label: string; value: string }[]
  description: string
  storyLink: string
  filmLink: string
  alt: Record<keyof typeof featuredStoryPhotos, string>
}

export const featuredStoryCopy = {
  en: {
    label: "Featured love story",
    names: ["Niloofar &", "Erfan"],
    details: [
      { label: "Location", value: "Shiraz, Iran" },
      { label: "Date", value: "May 2025" },
      { label: "Type", value: "Wedding" },
    ],
    description:
      "A small garden, two families, and a long afternoon that turned golden. We followed the day from the first tea to the last dance, and kept every quiet moment in between.",
    storyLink: "Read the story",
    filmLink: "Watch the film",
    alt: {
      portrait: "Niloofar and Erfan touch foreheads beneath Niloofar’s veil",
      detail:
        "Niloofar rests her hand, with her wedding ring visible, on Erfan’s jacket",
    },
  },
  fa: {
    label: "داستان عاشقانه منتخب",
    names: ["نیلوفر و", "عرفان"],
    details: [
      { label: "مکان", value: "شیراز" },
      { label: "تاریخ", value: "اردیبهشت ۱۴۰۴" },
      { label: "نوع", value: "عروسی" },
    ],
    description:
      "باغی کوچک، دو خانواده و بعدازظهری طولانی که به نور طلایی رسید. از اولین چای تا آخرین رقص همراهشان بودیم و همهٔ لحظه‌های آرام میانشان را ثبت کردیم.",
    storyLink: "خواندن داستان",
    filmLink: "تماشای فیلم",
    alt: {
      portrait:
        "نیلوفر و عرفان زیر تور عروس پیشانی‌هایشان را به هم تکیه داده‌اند",
      detail: "نیلوفر دستش را روی کت عرفان گذاشته و حلقهٔ ازدواجش پیداست",
    },
  },
} as const satisfies Record<Locale, FeaturedStoryCopy>
