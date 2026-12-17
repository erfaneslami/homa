import type { Locale } from "@/i18n/routing"

type Testimonial = { quote: string; couple: string }
type TestimonialsCopy = {
  label: string
  heading: readonly [opening: string, emphasis: string]
  sampleNotice: string
  weddingLocation: string
  quotes: readonly [Testimonial, Testimonial, Testimonial]
}

// Get written permission from each couple before publishing their words and names.
export const testimonials = {
  isSample: true,
  copy: {
    en: {
      label: "Kind words",
      heading: ["In their", "own words."],
      sampleNotice: "Sample text: replace with real words from your couples.",
      weddingLocation: "Wedding · Shiraz",
      quotes: [
        {
          quote:
            "We were nervous about being photographed. A few minutes in, it felt like we could just be ourselves.",
          couple: "Sample couple A",
        },
        {
          quote:
            "We got to sit with our friends, dance, and take it all in. Some of our favorite photos were taken when we had forgotten the camera was there.",
          couple: "Sample couple B",
        },
        {
          quote:
            "In the film we heard the room laugh again. We had forgotten that moment, and now it’s the part we always want to watch.",
          couple: "Sample couple C",
        },
      ],
    },
    fa: {
      label: "حرف‌های مهربان",
      heading: ["به", "زبان خودشان."],
      sampleNotice: "متن نمونه: با گفته‌های واقعی زوج‌ها جایگزین شود.",
      weddingLocation: "عروسی · شیراز",
      quotes: [
        {
          quote:
            "اولش جلوی دوربین استرس داشتیم. چند دقیقه که گذشت، احساس کردیم می‌توانیم راحت باشیم و خودمان باشیم.",
          couple: "زوج نمونه الف",
        },
        {
          quote:
            "کنار دوستانمان نشستیم، رقصیدیم و از روزمان لذت بردیم. بعضی از عکس‌های محبوبمان همان وقت‌هایی ثبت شدند که یادمان رفته بود دوربینی هست.",
          couple: "زوج نمونه ب",
        },
        {
          quote:
            "در فیلم دوباره صدای خندهٔ همه را شنیدیم. آن لحظه را فراموش کرده بودیم و حالا همان قسمتی است که همیشه دلمان می‌خواهد دوباره ببینیم.",
          couple: "زوج نمونه ج",
        },
      ],
    },
  } satisfies Record<Locale, TestimonialsCopy>,
}
