import type { QuickNavItemData } from "@/lib/transformData/homeContentTransform"
import { AppIcon } from "@/components/ui/app-icon"

interface QuickNavProps {
  items: QuickNavItemData[]
}

export function QuickNav({ items }: QuickNavProps) {
  return (
    <section className="section-py pt-0">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.href + item.label}
            className="h-full animate-fade-up"
            style={{ animationDelay: `${Math.min(index * 60, 240)}ms` }}
          >
            <a
              href={item.href}
              className="
                group flex flex-col items-center justify-center gap-4 p-5 h-full rounded-card border
                border-border-soft bg-surface/40 transition-all duration-300 hover:-translate-y-2
                hover:shadow-[0_0_40px_color-mix(in_srgb,var(--color-accent)_18%,transparent)] hover:border-accent hover:bg-surface/50
                focus-visible:ring-2 focus-visible:ring-accent

                max-sm:p-3 max-sm:gap-2
                "
            >
              <AppIcon
                name={item.icon}
                className="
                  w-12 h-12 text-accent transition-all duration-300 group-hover:scale-125
                  group-hover:drop-shadow-[0_0_10px_color-mix(in_srgb,var(--color-accent)_50%,transparent)]

                  max-sm:w-10 max-sm:h-10
                "
                strokeWidth={1.5}
              />
              <span
                className="
                  text-xl font-display font-bold uppercase tracking-wide text-white
                  text-center leading-tight transition-colors duration-200 group-hover:text-accent
                  max-md:text-lg max-sm:text-base
                "
              >
                {item.label}
              </span>
              <span
                className="
                  text-sm uppercase tracking-wide leading-snug text-white/45 text-center
                  transition-colors duration-200 group-hover:text-white/65

                  max-md:text-xs max-sm:text-[10px]
                "
              >
                {item.desc}
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
