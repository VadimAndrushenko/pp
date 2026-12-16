import type { Metadata } from "next"

import { MenuCategoryCard } from "@/components/ui/menu-category-card"
import { PageHero } from "@/components/ui/page-hero"
import { SectionHeading } from "@/components/ui/section-heading"
import { buildMenuBlocks } from "@/lib/menu-page-blocks"
import { getMenus } from "@/lib/data/menu"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { buildPageMetadata } from "@/lib/seo/metadata"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).menu
  return buildPageMetadata({
    title: `${content.title} ${content.accent}`,
    description: content.description,
    path: "/menu",
    locale,
  })
}

export default async function MenuPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)

  const menus = await getMenus(locale)

  const menuNumbers = new Map<string, number>()
  menus.forEach((menu, index) => menuNumbers.set(menu.id, menu.order ?? index + 1))

  const menuBlocks = buildMenuBlocks(menus, content.menu.sectionLabels)

  return (
    <>
      <PageHero
      locale={locale}
        breadcrumb={[{ label: content.menu.breadcrumb }]}
        title={content.menu.title}
        accent={content.menu.accent}
        description={content.menu.description}
      />

      <div className="space-y-10 pb-6">
        {menuBlocks.map((block) => (
          <div key={block.title}>
            <SectionHeading
              title={block.title}
              className="mb-5 lg:mb-6"
            />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
              {block.items.map((item, i) => {
                const menuNumber = menuNumbers.get(item.id)
                return (
                  <MenuCategoryCard
                    key={item.id}
                    item={item}
                    icon={block.icon(item)}
                    href={block.href?.(item)}
                    priority={block.priority?.(item, i)}
                    index={menuNumber != null ? menuNumber - 1 : undefined}
                    dishCountSuffix={content.menu.dishesSuffix}
                    locale={locale}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
