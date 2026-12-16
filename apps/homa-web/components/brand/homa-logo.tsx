import { brandName } from "@/content/navigation"
import { cn } from "@/lib/utils"

type HomaLogoProps = {
  variant?: "full" | "mark"
  className?: string
  size?: number
}

// Three strokes suggest the Homa bird in flight and taper into a feather.
export function HomaLogo({
  variant = "full",
  className,
  size = 28,
}: HomaLogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      dir="ltr"
    >
      <svg
        className="homa-logo-mark shrink-0"
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          pathLength="1"
          d="M2.5 7.5c5.4 0 8.6 3.2 11.6 8.1C17 10.1 20.7 6.8 25.5 6"
        />
        <path
          pathLength="1"
          d="M5.2 12.3c3.4.5 6.5 3.2 8.9 7.3 2.4-3.9 5.2-6.3 8.9-7.3"
        />
        <path
          pathLength="1"
          d="M8.7 17.4c2.2 1.2 4 3.1 5.4 5.2 1.5-2.3 3.3-4 5.3-5.2"
        />
      </svg>
      {variant === "full" && (
        <span
          lang="en"
          className="font-[family-name:var(--font-newsreader)] text-[21px] leading-none font-medium tracking-[0.18em]"
        >
          {brandName}
        </span>
      )}
    </span>
  )
}
