import type { Locale } from "@/i18n/routing"

// Add the studio's international WhatsApp number when it is ready to share.
const whatsAppNumber = ""
export const bookingWhatsAppUrl = `https://wa.me/${whatsAppNumber.replace(/\D/g, "")}`

type BookingCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  description: string
  checkDate: string
  whatsApp: string
}

// Replace the sample reply time in both descriptions with the studio's actual response time.
export const bookingCopy = {
  en: {
    label: "Booking",
    heading: ["Let’s tell your", "story."],
    description:
      "Choose your date and tell us about your day. We reply with care within one working day.",
    checkDate: "Check your date",
    whatsApp: "Message us on WhatsApp",
  },
  fa: {
    label: "رزرو",
    heading: ["بیایید", "داستان شما را بگوییم."],
    description:
      "تاریخ دلخواهتان را انتخاب کنید و از روزتان برایمان بگویید. ظرف یک روز کاری با دقت به شما پاسخ می‌دهیم.",
    checkDate: "بررسی تاریخ شما",
    whatsApp: "پیام در واتساپ",
  },
} as const satisfies Record<Locale, BookingCopy>
