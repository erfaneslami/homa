import type { Locale } from "@/i18n/routing"

const photos = {
  ceremony: ["ceremony-arches", "ceremony-laugh"],
  portrait: ["portrait-columns", "portrait-silhouette"],
  intimate: ["intimate-golden-hour", "intimate-lace-detail"],
} as const

type ChapterId = keyof typeof photos

type SamplesContent = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  chapters: readonly {
    id: ChapterId
    number: string
    title: string
    caption: string
    alt: readonly [string, string]
  }[]
}

export const samplesContent = {
  en: {
    label: "Samples",
    heading: ["Three days,", "three moods."],
    chapters: [
      {
        id: "ceremony",
        number: "01",
        title: "Ceremony",
        caption:
          "Joy held high beneath vaulted gold, then a soft laugh once the formal air relaxes.",
        alt: [
          "The groom lifts the bride beneath gilded arches in Shiraz.",
          "The bride laughs with the groom in a shaded courtyard.",
        ],
      },
      {
        id: "portrait",
        number: "02",
        title: "Portrait",
        caption:
          "Editorial black and white: columns, silhouette, and light that makes a quiet pose cinematic.",
        alt: [
          "The groom stands between stone columns in a black-and-white portrait.",
          "The couple stands in silhouette beneath a sunlit arch.",
        ],
      },
      {
        id: "intimate",
        number: "03",
        title: "Intimate",
        caption:
          "Foreheads almost touching at golden hour; lace and shadow when the world falls away.",
        alt: [
          "The bride and groom lean forehead to forehead in golden-hour light.",
          "The bride’s lace sleeve and wedding ring catch the light against the groom’s dark jacket.",
        ],
      },
    ],
  },
  fa: {
    label: "نمونه‌ها",
    heading: ["سه روز،", "سه حال‌وهوا."],
    chapters: [
      {
        id: "ceremony",
        number: "۰۱",
        title: "مراسم",
        caption:
          "شادی زیر طاق‌های طلایی به اوج می‌رسد و وقتی حال‌وهوای رسمی فروکش می‌کند، جای خودش را به خنده‌ای آرام می‌دهد.",
        alt: [
          "داماد زیر طاق‌های طلایی در شیراز عروس را بلند کرده است.",
          "عروس و داماد در سایهٔ حیاط می‌خندند.",
        ],
      },
      {
        id: "portrait",
        number: "۰۲",
        title: "پرتره",
        caption:
          "پرتره‌ای سیاه‌وسفید با ستون‌ها، سایه‌نماها و نوری که به یک لحظهٔ آرام حال‌وهوای سینمایی می‌دهد.",
        alt: [
          "داماد در پرتره‌ای سیاه‌وسفید میان ستون‌های سنگی ایستاده است.",
          "سایه‌نمای عروس و داماد زیر طاقی روشن از نور آفتاب دیده می‌شود.",
        ],
      },
      {
        id: "intimate",
        number: "۰۳",
        title: "صمیمی",
        caption:
          "در نور طلایی غروب، پیشانی‌ها نزدیک هم‌اند و جز تور و سایه چیزی به چشم نمی‌آید.",
        alt: [
          "عروس و داماد در نور طلایی غروب پیشانی‌هایشان را به هم نزدیک کرده‌اند.",
          "آستین توری و حلقهٔ عروس در کنار کت تیرهٔ داماد در نور دیده می‌شود.",
        ],
      },
    ],
  },
} as const satisfies Record<Locale, SamplesContent>

export function getSamples(locale: Locale) {
  const copy = samplesContent[locale]

  return {
    ...copy,
    chapters: copy.chapters.map(({ alt, ...chapter }) => ({
      ...chapter,
      images: photos[chapter.id].map((name, index) => ({
        src: `/images/home/samples/${name}.webp`,
        alt: alt[index],
      })),
    })),
  }
}
