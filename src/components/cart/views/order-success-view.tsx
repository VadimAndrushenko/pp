import { Check, Send } from "lucide-react"

import { useSiteLinks } from "@/components/providers/site-links-provider"
import { CHAT_CONTACTS, type ChatContactId } from "@/config/contact-methods"
import { useDictionary } from "@/components/providers/locale-provider"

interface OrderSuccessViewProps {
  contact: ChatContactId
  onSelectContact: (contact: ChatContactId) => void
  onClose: () => void
}

export function OrderSuccessView({
  contact,
  onSelectContact,
  onClose,
}: OrderSuccessViewProps) {
  const cart = useDictionary().cart
  const links = useSiteLinks()

  const restaurantContacts: Record<ChatContactId, string> = {
    telegram: links.telegram,
    whatsapp: links.whatsapp,
    zalo: links.zalo,
  }

  const ContactIcon = CHAT_CONTACTS.find((c) => c.id === contact)?.Icon ?? Send

  return (
    <div className="animate-fade-up flex-1 flex flex-col items-center justify-center gap-5 px-6 text-center">
      <div className="animate-scale-pop flex items-center justify-center w-24 h-24 rounded-full bg-success/15 border-2 border-success shadow-[0_0_40px_rgba(62,207,110,0.45)]">
        <Check className="w-12 h-12 text-success" strokeWidth={2.6} />
      </div>
      <div>
        <h3 className="font-display uppercase tracking-widest text-2xl font-bold text-white mb-1.5">
          {cart.orderSuccessTitle}
        </h3>
        <p className="font-display uppercase tracking-wider text-base text-accent mb-2">
          {cart.orderSuccessSubtitle}
        </p>
        <p className="text-sm text-white/45 leading-relaxed">
          {cart.orderSuccessText}
        </p>
        <p className="text-sm text-white/45 leading-relaxed mt-2">
          {cart.orderSuccessTime}
        </p>
      </div>
      <div className="w-full max-w-xs space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {CHAT_CONTACTS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => onSelectContact(id)}
              className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all duration-200 ${
                contact === id
                  ? "bg-accent/10 border-accent text-accent shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"
                  : "border-border-soft/50 text-white/65 hover:text-accent hover:border-accent"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.8} />
              <span className="font-display uppercase tracking-wider text-[11px]">{label}</span>
            </button>
          ))}
        </div>
        <a
          href={restaurantContacts[contact]}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2.5 py-3.5 rounded-full border-2 border-accent/60 bg-accent/10 text-accent font-display uppercase tracking-widest font-bold text-sm transition-all duration-300 hover:bg-accent hover:text-black hover:shadow-[0_0_26px_color-mix(in_srgb,var(--color-accent)_50%,transparent)] active:scale-[0.97]"
        >
          <ContactIcon className="w-[18px] h-[18px]" strokeWidth={2.2} />
          {cart.writeUs}
        </a>
      </div>
      <button
        onClick={onClose}
        className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent-hover font-display uppercase tracking-widest font-bold text-black text-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_26px_color-mix(in_srgb,var(--color-accent)_50%,transparent)] active:scale-[0.97]"
      >
        {cart.great}
      </button>
    </div>
  )
}
