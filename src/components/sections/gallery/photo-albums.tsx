"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import type { GalleryPhoto } from "@/types"
import { Card } from "@/components/ui/card"
import { Lightbox } from "@/components/ui/lightbox"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { useContent } from "@/components/providers/locale-provider"

interface AlbumGroup {
  dateKey: string
  dateLabel: string
  photos: GalleryPhoto[]
}

function groupByDate(photos: GalleryPhoto[]): AlbumGroup[] {
  const map = new Map<string, AlbumGroup>()
  for (const photo of photos) {
    const group = map.get(photo.dateKey) ?? { dateKey: photo.dateKey, dateLabel: photo.dateLabel, photos: [] }
    group.photos.push(photo)
    map.set(photo.dateKey, group)
  }
  return [...map.values()].sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1))
}

function scrollToDate(dateKey: string) {
  document.getElementById(`album-${dateKey}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

function PhotoThumb({ photo, onOpen }: { photo: GalleryPhoto; onOpen: () => void }) {
  return (
    <Card
      className="relative cursor-pointer overflow-hidden p-0"
      onClick={onOpen}
    >
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-surface">
        <Image
          src={photo.image}
          alt={photo.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover object-center"
        />
      </div>
      <div className="border-t border-border-soft bg-surface p-3">
        <p className="font-display uppercase leading-tight text-white">{photo.title}</p>
      </div>
    </Card>
  )
}

export function PhotoAlbums({ photos }: { photos: GalleryPhoto[] }) {
  const c = useContent().gallery
  const [activeAlbum, setActiveAlbum] = useState<{ photos: GalleryPhoto[]; index: number } | null>(null)
  const albums = useMemo(() => groupByDate(photos), [photos])
  const deepLinkHandled = useRef(false)

  useEffect(() => {
    if (deepLinkHandled.current) return
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""))
    const release = new URLSearchParams(window.location.search).get("release") || ""
    if (!hash || !release) return

    const target = albums.find((a) => `album-${a.dateKey}` === hash && a.dateKey === release)
    if (!target) return

    deepLinkHandled.current = true
    const timer = window.setTimeout(() => {
      window.document.getElementById(`album-${target.dateKey}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      setActiveAlbum({ photos: target.photos, index: 0 })
    }, 100)

    return () => window.clearTimeout(timer)
  }, [albums])

  return (
    <Section id="photos" className="scroll-mt-24">
      <SectionHeading
        eyebrow={c.photoAlbumsEyebrow}
        title={c.photoAlbumsTitle}
        accent={c.photoAlbumsAccent}
        description={c.photoAlbumsDescription}
      />

      <div className="flex flex-col gap-10">
        {albums.map((album) => (
          <div key={album.dateKey} id={`album-${album.dateKey}`}>
            <h3 className="mb-6 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              {album.dateLabel}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {album.photos.map((photo, index) => (
                <PhotoThumb
                  key={photo.id}
                  photo={photo}
                  onOpen={() => {
                    scrollToDate(album.dateKey)
                    setActiveAlbum({ photos: album.photos, index })
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {activeAlbum && (
        <Lightbox
          key={`${activeAlbum.index}-${activeAlbum.photos.length}`}
          photos={activeAlbum.photos}
          initialIndex={activeAlbum.index}
          onClose={() => setActiveAlbum(null)}
        />
      )}
    </Section>
  )
}
