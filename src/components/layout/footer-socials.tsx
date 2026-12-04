import { links as linksFallback } from "@/config/links"
import { FOOTER_SOCIALS, SOCIALS, type SocialId } from "@/config/socials"
import type { SiteSettings } from "@/lib/transformData"
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons"
import type { CSSProperties, ComponentType } from "react"

interface FooterSocialsProps {
  links?: SiteSettings["links"]
}

const SOCIAL_ICONS: Record<SocialId, ComponentType<{ className?: string }>> = {
  telegram: TelegramIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  tiktok: TikTokIcon,
}

export function FooterSocials({
  links = linksFallback,
}: FooterSocialsProps) {
  return (
    <div
      className="
        flex flex-wrap items-center justify-center 
        gap-4 rounded-card border border-border-soft bg-transparent px-6 py-4
        max-sm:py-2 max-sm:px-4 max-sm:gap-2
      "
      data-testid="footer-socials"
    >
      {FOOTER_SOCIALS.map((id) => {
        const meta = SOCIALS[id]
        const Icon = SOCIAL_ICONS[id]

        return (
          <a
            key={id}
            href={links[meta.linkKey]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={meta.label}
            data-testid={`footer-social-${meta.label.toLowerCase()}`}
            className="flex h-11 w-11 max-sm:h-9 max-sm:w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-(--brand) hover:text-(--brand) hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            style={{ "--brand": meta.color } as CSSProperties}
          >
            <Icon className="h-5 w-5" />
          </a>
        )
      })}
    </div>
  )
}
