export interface MenuDish {
  name: string
  description?: string
  subtitle?: string
  base?: string
  composition?: string
  weight?: string
  price: string
  discount?: number
  badges?: string[]
  /** Блюдо временно недоступно: зачёркнуто на сайте, в корзину не добавляется */
  outOfStock?: boolean
}

export interface MenuSection {
  id: string
  title: string
  subtitle?: string
  dishes: MenuDish[]
}

export interface MenuData {
  id: string
  title: string
  subtitle: string
  image: string
  sections: MenuSection[]
  group?: "main" | "alcohol" | "non-alcohol"
  order?: number
}
