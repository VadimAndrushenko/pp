import { MenuCategoryCard } from "@/components/ui/menu-category-card"
import { PageHero } from "@/components/ui/page-hero"
import { SectionHeading } from "@/components/ui/section-heading"
import type { MenuData } from "@/config/menu-data"
import { allMenuData } from "@/config/menu-data"
import { getMenuCategories } from "@/lib/payload/menu"
import { transformMenuCategories } from "@/lib/transformData/menuTransform"

export const revalidate = 5400

const categoryIcons: Record<string, string> = {
  breakfasts: "egg",
  zakuski: "skewer",
  salads: "salad",
  soups: "soup",
  grill: "skewer",
  home_kitchen: "chef-hat",
  eastern: "crescent",
  pasta: "fork-knife",
  asian: "bowl-steam",
  sides: "bowl-steam",
  "beer-snacks": "beer",
  sandwiches: "sandwich",
}

const drinkCategoryIcons: Record<string, string> = {
  vodka: "bottle",
  gin: "bottle",
  tequila: "bottle",
  rum: "bottle",
  whisky: "bottle",
  cognac: "bottle",
  liqueurs: "bottle",
  vermouth: "wine",
  sparkling: "wine",
  "white-wine": "wine",
  "rose-wine": "wine",
  "red-wine": "wine",
  "beer-local": "beer",
  "beer-international": "beer",
  "beer-specialty": "beer",
  "beer-draft": "beer",
  "beer-zero": "beer",
  cider: "beer",
  "classic-cocktails": "martini",
  highballs: "martini",
  "tropical-cocktails": "martini",
  "signature-cocktails": "martini",
  shots: "bottle",
  "shot-sets": "bottle",
  "cocktail-sets": "martini",
  coffee: "coffee",
  "vietnamese-coffee": "coffee",
  tea: "cup-soda",
  "fruit-tea": "cup-soda",
  juices: "citrus",
  smoothies: "citrus",
  "soft-drinks": "cup-soda",
  water: "glass-water",
  lemonades: "cup-soda",
  mocktails: "martini",
}

const hookahMenu: MenuData = {
  id: "hookah",
  title: "Кальянное меню",
  subtitle: "Премиальные табаки и чаши",
  image: "/images/hookah/shisha.webp",
  sections: [],
}

export default async function MenuPage() {
  const categories = await getMenuCategories()
  const dbMenus = transformMenuCategories(categories)
  const menus = dbMenus.length > 0 ? dbMenus : allMenuData

  const menuNumbers = new Map<string, number>()
  menus.forEach((menu, index) => menuNumbers.set(menu.id, menu.order ?? index + 1))

  const menuBlocks: {
    title: string
    items: MenuData[]
    icon: (item: MenuData) => string
    priority?: (item: MenuData, index: number) => boolean
    href?: (item: MenuData) => string | undefined
  }[] = [
    {
      title: "Основные разделы",
      items: menus.filter((item) => !item.group || item.group === "main"),
      icon: (item) => categoryIcons[item.id] ?? "cloche",
      priority: (_, i) => i < 2,
    },
    {
      title: "Алкогольное меню",
      items: menus.filter((item) => item.group === "alcohol"),
      icon: (item) => drinkCategoryIcons[item.id] ?? "bottle",
      priority: (item) => item.id === "vodka",
    },
    {
      title: "Безалкогольное меню",
      items: menus.filter((item) => item.group === "non-alcohol"),
      icon: (item) => drinkCategoryIcons[item.id] ?? "cup-soda",
      priority: (item) => item.id === "coffee",
    },
    {
      title: "Кальянное меню",
      items: [hookahMenu],
      icon: () => "hookah",
      priority: () => true,
      href: (item) => (item.id === "hookah" ? "/hookah" : undefined),
    },
  ]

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
