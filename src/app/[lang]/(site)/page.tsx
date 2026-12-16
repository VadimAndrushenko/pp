import type { Metadata } from "next"
import { HeroSection } from "@/components/sections/main/hero-section"
import { QuickNav } from "@/components/sections/main/quick-nav"
import { RestaurantVideo } from "@/components/ui/restaurant-video"
import { EventsPreview } from "@/components/sections/events/events-preview"
import { GalleryReleasesPreview } from "@/components/sections/main/gallery-releases-preview"
import { ServicesGrid } from "@/components/sections/main/services-grid"
import { getHomeContentData } from "@/lib/data/homeContent"
import { getEvents } from "@/lib/payload/events"
import { getGalleryReports, getGalleryVideos } from "@/lib/payload/gallery"
import { transformEvents, sortEventsByStart } from "@/lib/transformData/eventsTransform"
import { selectGalleryReleases } from "@/lib/transformData/galleryReleasesTransform"
import { buildMetadata } from "@/lib/seo/metadata"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)
  const home = await getHomeContentData(locale)

  return buildMetadata({
    seo: home.seo,
    title: home.seo.seoTitle || content.site.tagline,
    description: home.seo.seoDescription || content.site.description,
    path: "/",
    locale,
  })
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)

  const [eventsData, reportsData, videosData, homeData] = await Promise.all([
    getEvents(locale).then((docs) => transformEvents(docs, new Date(), locale)),
    getGalleryReports(locale),
    getGalleryVideos(locale),
    getHomeContentData(locale),
  ])

  const events = sortEventsByStart(eventsData)
  const services = homeData.services
  const sectionTitles = homeData.sectionTitles
  const releases = selectGalleryReleases({
    reports: reportsData,
    videos: videosData,
    photoPicks: homeData.galleryPhotoPicks,
    videoPicks: homeData.galleryVideoPicks,
    locale,
  })

  return (
    <>
      <HeroSection hero={homeData.hero} />
      <QuickNav items={homeData.quickNav} />
      <RestaurantVideo />
      <EventsPreview
        events={events}
        cardVariant="cell"
        title={sectionTitles.events}
        linkHref={withLocale("/events", locale)}
        linkLabel={content.main.viewAll}
      />
      <GalleryReleasesPreview
        title={sectionTitles.gallery}
        items={releases}
        linkHref={withLocale("/gallery", locale)}
        linkLabel={content.main.viewAll}
      />
      <ServicesGrid title={sectionTitles.menu} services={services} />
    </>
  )
}
