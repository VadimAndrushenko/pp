import Link from "next/link"
import { Send } from "lucide-react"
import type { ComponentType } from "react"

import { CONTACT_FORM_SOCIALS, SOCIALS, type SocialId } from "@/config/socials"
import { useSiteLinks } from "@/components/providers/site-links-provider"
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons"

const SOCIAL_ICONS: Record<SocialId, ComponentType<{ className?: string }>> = {
  telegram: Send,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  tiktok: TikTokIcon,
}

export function ContactFormSocials() {
  const links = useSiteLinks()

  return (
    <div className="relative mt-5 flex flex-wrap justify-center gap-4 border-t border-border-soft pt-4">
      {CONTACT_FORM_SOCIALS.map((id) => {
        const meta = SOCIALS[id]
        const Icon = SOCIAL_ICONS[id]

        return (
          <Link
            key={id}
            href={links[meta.linkKey]}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent flex items-center gap-1.5 text-xs text-white/65"
          >
            <Icon className="h-4 w-4" />
            {meta.label}
          </Link>
        )
      })}
    </div>
  )
}
