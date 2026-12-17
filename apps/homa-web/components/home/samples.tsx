import Image from "next/image"

import { getSamples } from "@/content/samples"
import type { Locale } from "@/i18n/routing"

import { SamplesMotion } from "./samples-motion"
import "./samples.css"

const imageSizes = [
  "auto, (prefers-reduced-motion: reduce) and (min-width: 80rem) 984px, (prefers-reduced-motion: reduce) and (min-width: 64rem) calc(82vw - 66px), (min-width: 80rem) 412px, (min-width: 64rem) calc(34.67vw - 32px), calc(82vw - 40px)",
  "auto, (prefers-reduced-motion: reduce) and (min-width: 80rem) 840px, (prefers-reduced-motion: reduce) and (min-width: 64rem) calc(70vw - 56px), (min-width: 80rem) 333px, (min-width: 64rem) calc(28vw - 26px), calc(70vw - 34px)",
] as const

export function Samples({ locale }: { locale: Locale }) {
  const { label, heading, chapters } = getSamples(locale)

  return (
    <section
      id="samples"
      aria-labelledby="samples-title"
      tabIndex={-1}
      className="samples home-editorial scroll-mt-16 text-start lg:scroll-mt-20"
    >
      <header className="samples-container">
        <p className="flex items-center gap-3 text-xs leading-none tracking-[0.2em] uppercase lang-fa:tracking-normal">
          <span aria-hidden="true" className="samples-rule h-px w-10" />
          {label}
        </p>
        <h2
          id="samples-title"
          className="mt-5 text-[clamp(36px,4.5vw,64px)] leading-[1.08] font-medium lang-fa:leading-[1.25] lang-fa:font-semibold"
        >
          {heading[0]}{" "}
          <em className="samples-emphasis lang-fa:not-italic">{heading[1]}</em>
        </h2>
      </header>

      <SamplesMotion direction={locale === "fa" ? "rtl" : "ltr"}>
        <div className="samples-stage samples-container" data-samples-stage>
          <div className="samples-chapters">
            {chapters.map(({ id, number, title, caption, images }) => (
              <article
                key={id}
                aria-labelledby={`samples-${id}-title`}
                className="samples-chapter"
                data-samples-chapter
                data-samples-number={number}
              >
                <div className="samples-copy" data-samples-copy>
                  <h3
                    id={`samples-${id}-title`}
                    className="leading-none lang-fa:leading-[1.25]"
                  >
                    <span className="samples-number block text-[clamp(64px,8vw,120px)] font-medium lang-fa:font-semibold">
                      {number}
                    </span>
                    <span className="mt-2 block font-sans text-xs tracking-[0.2em] uppercase lang-fa:tracking-normal">
                      {title}
                    </span>
                  </h3>
                  <p className="mt-4 max-w-[340px] font-heading text-xl leading-[1.5] lang-fa:font-sans lang-fa:leading-[1.9]">
                    {caption}
                  </p>
                </div>
                <div className="samples-photos">
                  {images.map(({ src, alt }, index) => (
                    <figure
                      key={src}
                      className="samples-photo"
                      data-samples-photo={index === 0 ? "a" : "b"}
                    >
                      <div className="samples-photo-clip">
                        <Image
                          src={src}
                          alt={alt}
                          fill
                          loading="lazy"
                          sizes={imageSizes[index]}
                          className="samples-image object-cover"
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="samples-progress text-xs" aria-hidden="true">
            <span className="tabular-nums" dir="ltr">
              <span data-samples-current>{chapters[0].number}</span>
              {" / "}
              {chapters[chapters.length - 1].number}
            </span>
            <span className="samples-progress-line">
              <span className="samples-progress-fill" data-samples-fill />
            </span>
          </div>
        </div>
      </SamplesMotion>
    </section>
  )
}
