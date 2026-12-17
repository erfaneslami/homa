import type { Locale } from "@/i18n/routing"

export const faqKeys = [
  "delivery",
  "reservation",
  "travel",
  "photo-count",
  "creative-direction",
  "weather",
] as const

type FaqItem = { question: string; answer: string }
type FaqCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  contactPrompt: string
  contactLink: string
  items: Record<(typeof faqKeys)[number], FaqItem>
}

// Draft answers. Update them to reflect the studio's policies before publishing.
export const faqCopy = {
  en: {
    label: "FAQ",
    heading: ["Questions,", "answered."],
    contactPrompt: "Can’t find your answer?",
    contactLink: "Write to us.",
    items: {
      delivery: {
        question: "How long until we get our photos and film?",
        answer:
          "Editing time varies with the coverage and film you choose. We’ll talk through an estimated delivery window while planning your day.",
      },
      reservation: {
        question: "How do we reserve our date?",
        answer:
          "Send us your date and a few details about your day. We’ll check availability and explain how to confirm the booking.",
      },
      travel: {
        question: "Do you travel for weddings and pre-wedding shoots?",
        answer:
          "Tell us where you’re planning to celebrate or shoot. We’ll discuss availability and travel arrangements for your location.",
      },
      "photo-count": {
        question: "How many edited photos do we receive?",
        answer:
          "The size of the gallery depends on the coverage and how the day unfolds. We’ll discuss what to expect as we plan together.",
      },
      "creative-direction": {
        question: "Can we choose the locations and the style?",
        answer:
          "Share the places and references you like. We’ll use them to plan around the light, timing, and mood you want.",
      },
      weather: {
        question: "What happens if the weather is bad?",
        answer:
          "We’ll talk through alternatives such as a sheltered spot or a change of timing, depending on your plans and the conditions.",
      },
    },
  },
  fa: {
    label: "پرسش‌های متداول",
    heading: ["پرسش‌ها،", "پاسخ‌ها."],
    contactPrompt: "پاسخ پرسشتان را پیدا نکردید؟",
    contactLink: "برایمان بنویسید.",
    items: {
      delivery: {
        question: "عکس‌ها و فیلم را چه زمانی تحویل می‌گیریم؟",
        answer:
          "زمان ادیت به نوع پوشش و فیلمی که انتخاب می‌کنید بستگی دارد. هنگام برنامه‌ریزی، دربارهٔ زمان تقریبی تحویل صحبت می‌کنیم.",
      },
      reservation: {
        question: "چطور تاریخ عروسی‌مان را رزرو کنیم؟",
        answer:
          "تاریخ و چند جزئیات دربارهٔ روزتان را برایمان بفرستید. بررسی می‌کنیم که آن روز آزاد هستیم یا نه و مراحل قطعی کردن رزرو را توضیح می‌دهیم.",
      },
      travel: {
        question: "برای عروسی و عکاسی پیش از عروسی به شهرهای دیگر می‌آیید؟",
        answer:
          "بگویید مراسم یا عکاسی را کجا در نظر گرفته‌اید. دربارهٔ امکان حضور و هماهنگی‌های سفر به آنجا صحبت می‌کنیم.",
      },
      "photo-count": {
        question: "چند عکس ادیت‌شده تحویل می‌گیریم؟",
        answer:
          "تعداد عکس‌های گالری به نوع پوشش و اتفاق‌های روز بستگی دارد. در زمان برنامه‌ریزی دربارهٔ تعداد تقریبی صحبت می‌کنیم.",
      },
      "creative-direction": {
        question: "می‌توانیم لوکیشن و سبک عکاسی و فیلم را انتخاب کنیم؟",
        answer:
          "مکان‌ها و نمونه‌هایی را که دوست دارید با ما در میان بگذارید. با توجه به نور، زمان‌بندی و حال‌وهوای دلخواهتان برنامه‌ریزی می‌کنیم.",
      },
      weather: {
        question: "اگر هوا نامساعد باشد چه کار می‌کنیم؟",
        answer:
          "بسته به برنامه و شرایط هوا، با هم گزینه‌هایی مثل یک فضای سرپوشیده یا تغییر ساعت را بررسی می‌کنیم.",
      },
    },
  },
} as const satisfies Record<Locale, FaqCopy>
