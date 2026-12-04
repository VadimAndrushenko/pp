"use client"

import { useDeferredValue, useMemo, useState } from "react"
import {
  INITIAL_VISIBLE,
  VISIBLE_STEP,
} from "@/components/cart/cart.constants"
import type { AllDish } from "@/components/cart/cart.types"

export function useDishSearch(dishes: AllDish[]) {
  const [query, setQuery] = useState("")
  const [badge, setBadge] = useState<string | null>(null)
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)
  const deferredQuery = useDeferredValue(query)

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return dishes.filter(({ dish, menuTitle, sectionTitle, menuGroup }) => {
      const text = [
        dish.name,
        dish.description,
        dish.composition,
        dish.subtitle,
        dish.base,
        menuTitle,
        sectionTitle,
        menuGroup,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
      const matchQuery = !q || text.includes(q)
      const matchBadge = !badge || (dish.badges ?? []).some((b) => b.toLowerCase() === badge)
      return matchQuery && matchBadge
    })
  }, [dishes, deferredQuery, badge])

  const filterKey = `${deferredQuery}\u0000${badge ?? ""}`
  const [lastFilterKey, setLastFilterKey] = useState(filterKey)
  if (lastFilterKey !== filterKey) {
    setLastFilterKey(filterKey)
    setVisibleCount(INITIAL_VISIBLE)
  }

  return {
    query,
    setQuery,
    badge,
    setBadge,
    expandedKey,
    toggleExpanded: (key: string) =>
      setExpandedKey((current) => (current === key ? null : key)),
    results,
    shown: results.slice(0, visibleCount),
    visibleCount,
    showMore: () => setVisibleCount((count) => count + VISIBLE_STEP),
  }
}
