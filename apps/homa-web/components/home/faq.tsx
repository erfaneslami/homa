import { PlusIcon } from "lucide-react"
import Link from "next/link"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqCopy, faqKeys } from "@/content/faq"
import { getPathname, type Locale } from "@/i18n/routing"

import { EditorialReveal } from "./editorial-reveal"
import "./faq.css"

export function Faq({ locale }: { locale: Locale }) {
  const copy = faqCopy[locale]
  const [opening, emphasis] = copy.heading
  const items = faqKeys.map((key) => ({ key, ...copy.items[key] }))
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }

  return (
    <section
      aria-labelledby="home-faq-title"
      className="home-faq bg-home-paper py-20 text-start text-home-ink lg:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <EditorialReveal className="mx-auto grid max-w-7xl gap-y-10 px-6 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:px-10">
        <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
          <p
            data-home-reveal="text"
            className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase lang-fa:leading-[1.9] lang-fa:tracking-normal"
          >
            <span
              aria-hidden="true"
              className="home-draw-line h-px w-10 shrink-0 bg-homa-gold-accent"
            />
            {copy.label}
          </p>
          <h2
            id="home-faq-title"
            data-home-reveal="text"
            className="mt-5 text-[clamp(44px,5.5vw,80px)] leading-[1.02] font-medium text-balance [--reveal-delay:100ms] lang-fa:leading-[1.25] lang-fa:font-semibold"
          >
            {opening}{" "}
            <em className="lang-fa:font-normal lang-fa:not-italic">
              {emphasis}
            </em>
          </h2>
          <p
            data-home-reveal="text"
            className="mt-5 text-lg leading-relaxed text-home-ink/75 [--reveal-delay:200ms] lang-fa:leading-[1.9]"
          >
            {copy.contactPrompt}{" "}
            <Link
              href={getPathname({ href: "/contact", locale })}
              className="inline-flex min-h-11 items-center text-home-ink underline decoration-current/40 underline-offset-6 homa-focus hover:decoration-current"
            >
              {copy.contactLink}
            </Link>
          </p>
        </div>

        <div
          data-home-reveal="text"
          className="min-w-0 [--reveal-delay:100ms] lg:col-span-7 lg:col-start-6"
        >
          <Accordion
            multiple={false}
            keepMounted
            className="border-t border-home-line"
          >
            {items.map(({ key, question, answer }) => (
              <AccordionItem
                key={key}
                value={key}
                className="border-b border-home-line last:border-b"
              >
                <AccordionTrigger
                  className="home-faq-trigger min-h-16 items-center gap-4 rounded-none py-4 font-heading text-[22px] leading-tight font-medium text-home-ink homa-focus transition-none after:hidden hover:no-underline focus-visible:border-transparent focus-visible:ring-0 lang-fa:leading-[1.25] lang-fa:font-semibold"
                  indicator={
                    <span
                      aria-hidden="true"
                      className="home-faq-toggle ms-auto shrink-0"
                    >
                      <PlusIcon className="size-5" strokeWidth={1.5} />
                    </span>
                  }
                >
                  {question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-[65ch] pe-8 text-base leading-relaxed text-home-ink/75 lang-fa:leading-[1.9]">
                    {answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </EditorialReveal>
    </section>
  )
}
