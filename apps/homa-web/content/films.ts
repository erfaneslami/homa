import type { Locale } from "@/i18n/routing"

export type FilmSource =
  | { kind: "file"; src: string }
  | { kind: "embed"; provider: "youtube" | "vimeo"; videoId: string }

type FilmCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  allFilms: string
  close: string
  open: string
  sample: string
  category: string
  films: Record<FilmId, { title: string; alt: string }>
}

// Replace the demo and sample durations with the studio's finished films.
const demoSource: FilmSource = {
  kind: "file",
  src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
}

const films = [
  {
    id: "beneath-the-arches",
    thumbnail: "/images/home/samples/ceremony-arches.webp",
    position: "50% 15%",
    duration: "4:12",
    source: demoSource,
    isSample: true,
  },
  {
    id: "in-the-quiet",
    thumbnail: "/images/home/samples/portrait-silhouette.webp",
    position: "50% 50%",
    duration: "4:12",
    source: demoSource,
    isSample: true,
  },
  {
    id: "last-light",
    thumbnail: "/images/home/samples/intimate-golden-hour.webp",
    position: "50% 35%",
    duration: "4:12",
    source: demoSource,
    isSample: true,
  },
] as const

type FilmId = (typeof films)[number]["id"]

const copy = {
  en: {
    label: "Films",
    heading: ["Stories that", "move."],
    allFilms: "All films",
    close: "Close film",
    open: "Open film",
    sample: "Demo video · replace with the finished film.",
    category: "Wedding film",
    films: {
      "beneath-the-arches": {
        title: "Beneath the Arches",
        alt: "A groom lifts his bride beneath gilded arches.",
      },
      "in-the-quiet": {
        title: "In the Quiet",
        alt: "A couple stands in silhouette beneath a sunlit arch.",
      },
      "last-light": {
        title: "Last Light",
        alt: "A bride and groom lean forehead to forehead in golden light.",
      },
    },
  },
  fa: {
    label: "فیلم‌ها",
    heading: ["داستان‌هایی که", "حرکت دارند."],
    allFilms: "همه فیلم‌ها",
    close: "بستن فیلم",
    open: "باز کردن فیلم",
    sample: "ویدیوی نمونه · با فیلم نهایی جایگزین شود.",
    category: "فیلم عروسی",
    films: {
      "beneath-the-arches": {
        title: "زیر طاق‌ها",
        alt: "داماد عروس را زیر طاق‌های طلایی بلند کرده است.",
      },
      "in-the-quiet": {
        title: "در سکوت",
        alt: "سایه‌نمای زوج زیر طاقی روشن از نور آفتاب دیده می‌شود.",
      },
      "last-light": {
        title: "آخرین نور",
        alt: "عروس و داماد در نور طلایی پیشانی‌هایشان را به هم نزدیک کرده‌اند.",
      },
    },
  },
} as const satisfies Record<Locale, FilmCopy>

export function getFilms(locale: Locale) {
  const content = copy[locale]
  const digits = new Intl.NumberFormat(locale)

  return {
    ...content,
    films: films.map((film) => ({
      ...film,
      ...content.films[film.id],
      duration: film.duration.replace(/\d/g, (digit) => digits.format(+digit)),
    })),
  }
}

export function getFilmEmbedUrl(
  source: Extract<FilmSource, { kind: "embed" }>
) {
  const id = encodeURIComponent(source.videoId)

  return source.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=0`
    : `https://player.vimeo.com/video/${id}?dnt=1&autoplay=0`
}
