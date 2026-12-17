"use client"

import { XIcon } from "lucide-react"
import { useRef, useState, type ReactNode } from "react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { getFilmEmbedUrl, type FilmSource } from "@/content/films"

import { useHomeReveal } from "./use-home-reveal"

export function FilmsReveal({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  const root = useHomeReveal("-10% 0px")

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}

export function FilmDialog({
  children,
  title,
  source,
  poster,
  openLabel,
  closeLabel,
  sampleLabel,
}: {
  children: ReactNode
  title: string
  source: FilmSource
  poster: string
  openLabel: string
  closeLabel: string
  sampleLabel?: string
}) {
  const [open, setOpen] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label={openLabel}
        className="film-trigger block w-full text-start homa-focus"
      >
        {children}
      </DialogTrigger>
      <DialogContent
        initialFocus={closeButton}
        showCloseButton={false}
        className="film-dialog max-h-[calc(100dvh-2rem)] max-w-[min(1100px,calc(100%-2rem))] gap-4 overflow-y-auto rounded-none bg-surface-deep p-4 text-on-deep ring-0 sm:max-w-[min(1100px,calc(100%-2rem))] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="self-center">
            <DialogTitle className="text-[22px] leading-tight lang-fa:leading-[1.25] lang-fa:font-semibold">
              {title}
            </DialogTitle>
            {sampleLabel && (
              <DialogDescription className="mt-1 text-on-deep/75 lang-fa:leading-[1.9]">
                {sampleLabel}
              </DialogDescription>
            )}
          </div>
          <DialogClose
            ref={closeButton}
            aria-label={closeLabel}
            className="grid size-11 shrink-0 place-items-center border border-current/30 homa-focus hover:border-current"
          >
            <XIcon aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </DialogClose>
        </div>

        <div className="film-player-frame aspect-video w-full justify-self-center bg-on-deep/10">
          {/* The dialog may remain mounted during dismissal. Stop playback as soon as it closes. */}
          {open && <FilmPlayer source={source} title={title} poster={poster} />}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function FilmPlayer({
  source,
  title,
  poster,
}: {
  source: FilmSource
  title: string
  poster: string
}) {
  if (source.kind === "embed") {
    return (
      <iframe
        title={title}
        src={getFilmEmbedUrl(source)}
        allowFullScreen
        className="block size-full"
      />
    )
  }

  return (
    <video
      aria-label={title}
      className="block size-full"
      controls
      playsInline
      preload="none"
      poster={poster}
      src={source.src}
    />
  )
}
