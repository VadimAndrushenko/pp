import { MenuCategoryCard } from "@/components/ui/menu-category-card"
import { PageHero } from "@/components/ui/page-hero"
import { SectionHeading } from "@/components/ui/section-heading"
import { allMenuData } from "@/data/menu"
import { buildMenuBlocks } from "@/lib/menu-page-blocks"
import { getMenuCategories } from "@/lib/payload/menu"
import { transformMenuCategories } from "@/lib/transformData/menuTransform"

export default async function MenuPage() {
  const categories = await getMenuCategories()
  const dbMenus = transformMenuCategories(categories)
  const menus = dbMenus.length > 0 ? dbMenus : allMenuData

  const menuNumbers = new Map<string, number>()
  menus.forEach((menu, index) => menuNumbers.set(menu.id, menu.order ?? index + 1))

  const menuBlocks = buildMenuBlocks(menus)

  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Меню" }]}
        title="Меню"
        accent="ресторана"
        description="Завтраки, основные блюда, напитки и кальяны. Выберите раздел — внутри полное меню с ценами и составом."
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
