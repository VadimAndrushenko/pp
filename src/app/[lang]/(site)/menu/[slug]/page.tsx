import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { MenuHero } from "@/components/sections/menu/menu-hero"
import { MenuNav } from "@/components/sections/menu/menu-nav"
import { MenuSection } from "@/components/sections/menu/menu-section"
import { StarDivider } from "@/components/ui/star-divider"
import { buildMetadata } from "@/lib/seo/metadata"
import { MenuStructuredData } from "@/components/seo/StructuredData"
import { resolveImageUrlNullable } from "@/lib/transformData/resolveImageUrl"
import { getMenuCategories, getMenuSlugs } from "@/lib/payload/menu"
import { getMenuBySlug, getMenus } from "@/lib/data/menu"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

export async function generateStaticParams() {
  const slugs = await getMenuSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  const locale = getLocale(lang)
  const categories = await getMenuCategories(locale)
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    const menu = await getMenuBySlug(locale, slug)
    if (!menu) return {}
    return buildMetadata({
      title: menu.title,
      description: menu.subtitle,
      path: `/menu/${slug}`,
      image: menu.image,
      locale,
    })
  }

  return buildMetadata({
    seo: category,
    title: category.title,
    description: category.subtitle,
    path: `/menu/${slug}`,
    image: resolveImageUrlNullable(category.image),
    locale,
  })
}

export default async function MenuCategoryPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)
  const menus = await getMenus(locale)
  const menu = menus.find((m) => m.id === slug)

  if (!menu) {
    notFound()
  }

  const menuPosition = menus.findIndex((m) => m.id === slug)
  const menuIndex = (menus[menuPosition]?.order ?? menuPosition + 1) - 1
  const sectionStarts = menu.sections.reduce<number[]>((acc, section) => {
    const prev = acc[acc.length - 1] ?? 0
    acc.push(prev + section.dishes.length)
    return acc
  }, [])

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { label: content.menu.breadcrumb, href: withLocale("/menu", locale) },
          { label: menu.title },
        ]}
      />
      <MenuStructuredData menu={menu} locale={locale} />

      <MenuHero menu={menu} index={menuIndex} label={content.menu.heroLabel} />
      {menu.sections.length === 1 && <StarDivider className="mb-8" />}
      <MenuNav sections={menu.sections} />

      <div>
        {menu.sections.map((section, i) => (
          <MenuSection key={section.id} section={section} heading={menu.sections.length > 1} startIndex={i === 0 ? 0 : sectionStarts[i - 1]} />
        ))}
      </div>
    </>
  )
}
