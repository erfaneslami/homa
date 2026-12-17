import type { Locale } from "@/i18n/routing"

type Step = { title: string; description: string }
type HowItWorksCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  steps: readonly [Step, Step, Step, Step, Step]
}

export const howItWorksCopy = {
  en: {
    label: "How it works",
    heading: ["Five calm steps,", "from hello to forever."],
    steps: [
      {
        title: "Booking",
        description: "We have a short call and reserve your date.",
      },
      {
        title: "Planning",
        description:
          "We get to know your story and talk through locations and the schedule.",
      },
      {
        title: "Shoot",
        description: "We stay close and work quietly so you can enjoy the day.",
      },
      {
        title: "Editing",
        description:
          "We refine the color and edit your film around the story of your day.",
      },
      {
        title: "Delivery",
        description: "Your private gallery and film are ready to share.",
      },
    ],
  },
  fa: {
    label: "مراحل کار",
    heading: ["پنج قدم آرام،", "از اولین گفتگو تا همیشه."],
    steps: [
      {
        title: "رزرو",
        description:
          "در یک تماس کوتاه صحبت می‌کنیم و تاریخ‌تان را رزرو می‌کنیم.",
      },
      {
        title: "برنامه‌ریزی",
        description:
          "با داستان شما آشنا می‌شویم و دربارهٔ مکان‌ها و زمان‌بندی حرف می‌زنیم.",
      },
      {
        title: "عکاسی و فیلم‌برداری",
        description:
          "نزدیک‌تان می‌مانیم و بی‌سروصدا کار می‌کنیم تا از روزتان لذت ببرید.",
      },
      {
        title: "ادیت",
        description:
          "رنگ‌ها را با دقت تنظیم می‌کنیم و فیلم را بر اساس داستان روزتان می‌سازیم.",
      },
      {
        title: "تحویل",
        description: "گالری خصوصی و فیلم‌تان آمادهٔ اشتراک‌گذاری است.",
      },
    ],
  },
} as const satisfies Record<Locale, HowItWorksCopy>
