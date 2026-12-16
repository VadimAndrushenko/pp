"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import type { GalleryVideo } from "@/types"
import { Card } from "@/components/ui/card"
import { VideoLightbox } from "@/components/ui/video-lightbox"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Play } from "lucide-react"
import { useContent } from "@/components/providers/locale-provider"

interface AlbumGroup {
  dateKey: string
  dateLabel: string
  videos: GalleryVideo[]
}

function groupByDate(videos: GalleryVideo[]): AlbumGroup[] {
  const map = new Map<string, AlbumGroup>()
  for (const video of videos) {
    const group = map.get(video.dateKey) ?? { dateKey: video.dateKey, dateLabel: video.dateLabel, videos: [] }
    group.videos.push(video)
    map.set(video.dateKey, group)
  }
  return [...map.values()].sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1))
}

function scrollToDate(dateKey: string) {
  document.getElementById(`album-${dateKey}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

function VideoThumb({ video, onClick }: { video: GalleryVideo; onClick: () => void }) {
  return (
    <Card
      className="relative cursor-pointer overflow-hidden p-0"
      onClick={onClick}
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface">
        <Image
          src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
          >
            <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
          </div>
        </div>
      </div>
      <div className="border-t border-border-soft bg-surface p-3">
        <p className="font-display uppercase leading-tight text-white">{video.title}</p>
        <p className="text-xs text-white/45">{video.dateLabel}</p>
      </div>
    </Card>
  )
}

export function VideoAlbums({ videos }: { videos: GalleryVideo[] }) {
  const c = useContent().gallery
  const [activeAlbum, setActiveAlbum] = useState<{ videos: GalleryVideo[]; index: number } | null>(null)
  const albums = useMemo(() => groupByDate(videos), [videos])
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
      setActiveAlbum({ videos: target.videos, index: 0 })
    }, 100)

    return () => window.clearTimeout(timer)
  }, [albums])

  return (
    <Section id="videos" className="scroll-mt-24">
      <SectionHeading
        eyebrow={c.photoAlbumsEyebrow}
        title={c.videoAlbumsTitle}
        accent={c.videoAlbumsAccent}
        description={c.videoAlbumsDescription}
      />

      <div className="flex flex-col gap-10">
        {albums.map((album) => (
          <div key={album.dateKey} id={`album-${album.dateKey}`}>
            <h3 className="mb-6 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              {album.dateLabel}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {album.videos.map((video, index) => (
                <VideoThumb
                  key={video.id}
                  video={video}
                  onClick={() => {
                    scrollToDate(album.dateKey)
                    setActiveAlbum({ videos: album.videos, index })
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {activeAlbum && (
        <VideoLightbox
          key={`${activeAlbum.index}-${activeAlbum.videos.length}`}
          videos={activeAlbum.videos}
          initialIndex={activeAlbum.index}
          onClose={() => setActiveAlbum(null)}
        />
      )}
    </Section>
  )
}
