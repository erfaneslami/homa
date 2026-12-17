import type { Locale } from "@/i18n/routing"

export const packageSlugs = ["essential", "signature", "complete"] as const
type PackageSlug = (typeof packageSlugs)[number]

type Package = {
  name: string
  description: string
  inclusions: readonly [string, string, string, string, string]
}

type PackagesCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  description: string
  mostChosen: string
  requestPrice: string
  compare: string
  packages: Record<PackageSlug, Package>
}

// These inclusions are placeholders. Replace them with the studio's package details.
export const packagesCopy = {
  en: {
    label: "Packages",
    heading: ["Simple ways", "to begin."],
    description:
      "Every day is different. Tell us yours and we will shape the details with you.",
    mostChosen: "Most chosen",
    requestPrice: "Request price",
    compare: "Compare all packages",
    packages: {
      essential: {
        name: "Essential",
        description: "Wedding photography for the moments you want to keep.",
        inclusions: [
          "Wedding photography",
          "Getting-ready photos",
          "Ceremony photos",
          "Couple portraits",
          "Private photo gallery",
        ],
      },
      signature: {
        name: "Signature",
        description:
          "Photography and film to remember how the day looked and felt.",
        inclusions: [
          "Wedding photography",
          "Wedding film",
          "Ceremony coverage",
          "Couple portraits",
          "Private gallery with the film",
        ],
      },
      complete: {
        name: "Complete",
        description:
          "The days leading up to your wedding, the day itself, and an album to keep.",
        inclusions: [
          "Wedding photography",
          "Wedding film",
          "Pre-wedding shoot",
          "Wedding album",
          "Private gallery with the film",
        ],
      },
    },
  },
  fa: {
    label: "پکیج‌ها",
    heading: ["راه‌های ساده", "برای شروع."],
    description:
      "هر عروسی حال‌وهوای خودش را دارد. از روزتان برایمان بگویید تا جزئیات را با هم مشخص کنیم.",
    mostChosen: "پرانتخاب‌ترین",
    requestPrice: "درخواست قیمت",
    compare: "مقایسه همه پکیج‌ها",
    packages: {
      essential: {
        name: "پایه",
        description: "عکاسی عروسی برای لحظه‌هایی که می‌خواهید به یاد بسپارید.",
        inclusions: [
          "عکاسی عروسی",
          "عکس‌های آماده‌شدن",
          "عکس‌های مراسم",
          "پرتره‌های دونفره",
          "گالری خصوصی عکس‌ها",
        ],
      },
      signature: {
        name: "امضا",
        description:
          "عکس و فیلم برای به یاد آوردن لحظه‌ها و حس‌وحال روز عروسی‌تان.",
        inclusions: [
          "عکاسی عروسی",
          "فیلم عروسی",
          "پوشش مراسم",
          "پرتره‌های دونفره",
          "گالری خصوصی همراه با فیلم",
        ],
      },
      complete: {
        name: "کامل",
        description:
          "از روزهای پیش از عروسی تا خود مراسم، همراه با آلبومی برای یادگاری.",
        inclusions: [
          "عکاسی عروسی",
          "فیلم عروسی",
          "جلسهٔ عکاسی پیش از عروسی",
          "آلبوم عروسی",
          "گالری خصوصی همراه با فیلم",
        ],
      },
    },
  },
} as const satisfies Record<Locale, PackagesCopy>
