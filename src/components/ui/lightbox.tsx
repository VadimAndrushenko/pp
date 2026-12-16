"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { GalleryPhoto } from "@/types"
import { useDictionary } from "@/components/providers/locale-provider"

type Phase = "idle" | "entering" | "open" | "leaving"

interface LightboxProps {
  photos: GalleryPhoto[]
  initialIndex: number
  onClose: () => void
}

export function Lightbox({ photos, initialIndex, onClose }: LightboxProps) {
  const dict = useDictionary()
  const [phase, setPhase] = useState<Phase>("entering")
  const [selectedIndex, setSelectedIndex] = useState(initialIndex)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel({ startIndex: initialIndex })

  const close = useCallback(() => setPhase("leaving"), [])

  useEffect(() => {
    if (phase !== "entering") return
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    const id = requestAnimationFrame(() => setPhase("open"))
    return () => cancelAnimationFrame(id)
  }, [phase])

  useEffect(() => {
    if (phase !== "leaving") return
    const id = setTimeout(() => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
      onClose()
    }, 350)
    return () => clearTimeout(id)
  }, [phase, onClose])

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
    }
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
    }
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi])

  useEffect(() => {
    if (phase !== "open") return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") emblaApi?.scrollNext()
      if (e.key === "ArrowLeft") emblaApi?.scrollPrev()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [phase, emblaApi, close])

  if (phase === "idle") return null

  const current = photos[selectedIndex]

  return (
    <div
      className={`fixed inset-0 z-50 ${phase === "leaving" ? "animate-overlay-leave" : "animate-overlay-enter"}`}
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={close}
    >
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-8">
        <div
          className={`relative flex h-[85vh] w-full max-w-6xl flex-col max-sm:h-[80vh] ${
            phase === "leaving" ? "animate-modal-leave" : "animate-modal-enter"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={close}
            aria-label={dict.a11y.close}
            className="absolute top-4 right-4 z-20 flex aspect-square w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/20"
          >
            <X size={20} strokeWidth={2.5} />
          </button>

          <div className="relative min-h-0 flex-1">
            {canScrollPrev && (
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label={dict.a11y.previousPhoto}
                className="absolute left-0 top-1/2 z-20 flex aspect-square w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-all duration-200 hover:bg-white/25 max-sm:w-8"
              >
                <ChevronLeft size={24} strokeWidth={2.5} />
              </button>
            )}
            {canScrollNext && (
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label={dict.a11y.nextPhoto}
                className="absolute right-0 top-1/2 z-20 flex aspect-square w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-all duration-200 hover:bg-white/25 max-sm:w-8"
              >
                <ChevronRight size={24} strokeWidth={2.5} />
              </button>
            )}

            <div className="absolute top-4 left-4 z-10 rounded-full bg-black/40 px-3 py-1.5 text-xs font-display uppercase tracking-wider text-white">
              {selectedIndex + 1}/{photos.length}
            </div>

            <div ref={emblaRef} className="h-full overflow-hidden">
              <div className="flex h-full">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative h-full min-w-0 flex-[0_0_100%] px-1.5">
                    <Image
                      src={photo.imageLarge || photo.image}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 1152px"
                      draggable={false}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex shrink-0 flex-col items-center gap-1 border-t border-white/10 bg-black/85 p-4 backdrop-blur-sm">
            <p className="text-xl font-display uppercase tracking-wider text-white">
              {current?.title}
            </p>
            <p className="text-xs text-white/70">{current?.dateLabel}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
