import type { MenuSection } from "@/config/menu-data"

export function MenuNav({ sections }: { sections: MenuSection[] }) {
  if (sections.length < 2) return null
  return (
    <nav className="sticky top-[72px] z-30 -mx-1 px-1 py-2 mb-8 overflow-x-auto scrollbar-none bg-bg/80 backdrop-blur-md">
      <div className="flex gap-2 w-max">
        { sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="whitespace-nowrap rounded-full border border-border-soft bg-surface/50 px-5 py-2.5 font-display text-sm uppercase tracking-wider text-white/70 transition-all duration-200 hover:border-accent hover:text-accent"
          >
            {section.title}
          </a>
        ))}
      </div>
    </nav>
  )
}