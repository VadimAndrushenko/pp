"use client"

import { ArrowRight, X } from "lucide-react"

import { OrderDialog } from "@/components/ui/order-dialog"
import { useSiteLinks } from "@/components/providers/site-links-provider"
import { IconGrab, IconOwnDelivery } from "./delivery-icons"
import { useContent, useDictionary } from "@/components/providers/locale-provider"

export type DeliveryDialogPhase = "idle" | "entering" | "open" | "leaving"

interface DeliveryMethodDialogProps {
  phase: DeliveryDialogPhase
  orderOpen: boolean
  onClose: () => void
  onOrderOpenChange: (open: boolean) => void
}



export function DeliveryMethodDialog({
  phase,
  orderOpen,
  onClose,
  onOrderOpenChange,
}: DeliveryMethodDialogProps) {
  const links = useSiteLinks()
  const c = useContent().delivery
  const dict = useDictionary()
  const methods = [
    { key: 'grab', label: c.dialogGrab, description: c.dialogGrabDescription, href: '', color: '#00B14F', glowColor: 'rgba(0,177,79,0.2)' },
    { key: 'own', label: c.dialogOwn, description: c.dialogOwnDescription, href: null as string | null, color: '#FF6A00', glowColor: 'rgba(255,106,0,0.2)' },
  ]

  return (
    <>
      {phase !== "idle" && (
        <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
          phase === "leaving" ? "animate-overlay-leave" : "animate-overlay-enter"
        }`}
        style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
        onClick={onClose}
      >
        <div
          className={`relative w-full max-w-lg bg-surface rounded-2xl border border-border shadow-2xl overflow-hidden ${
            phase === "leaving" ? "animate-modal-leave" : "animate-modal-enter"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500" />

          <button
            onClick={onClose}
            aria-label={dict.a11y.close}
            className="absolute top-2 right-2 z-10 p-2 rounded-full bg-black/5 hover:bg-black/10 text-text-muted hover:text-text-primary transition-all duration-200 hover:rotate-90"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>

          <div className="p-8 max-sm:p-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-display font-bold text-text-primary mb-2">
                {c.methodTitle}
              </h3>
              <p className="text-sm lg:text-base text-text-muted">
                {c.methodQuestion}
              </p>
            </div>

            <div className="flex gap-4 max-[420px]:flex-col">
              {methods.map((m) => {
                const href = m.key === "grab" ? links.grab : m.href
                const Tag = href ? "a" : "button"
                return (
                  <Tag
                    key={m.key}
                    href={href ?? undefined}
                    onClick={!href ? () => onOrderOpenChange(true) : undefined}
                    aria-haspopup={!href ? "dialog" : undefined}
                    className="group/method relative flex-1 flex flex-col items-center gap-4 rounded-xl border-2 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 max-sm:px-4 max-sm:py-6 max-[420px]:w-full overflow-hidden"
                    style={{
                      borderColor: m.color,
                      color: m.color,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover/method:opacity-100 transition-opacity duration-300 bg-gradient-to-br"
                      style={{
                        background: `linear-gradient(135deg, ${m.glowColor.replace("0.2", "0.08")} 0%, transparent 60%)`,
                      }}
                    />

                    <div className="relative transition-transform duration-300 group-hover/method:scale-110">
                      {m.key === "grab" ? (
                        <IconGrab className="w-14 h-14" color={m.color} />
                      ) : (
                        <IconOwnDelivery color={m.color} />
                      )}
                    </div>

                    <div className="relative flex flex-col gap-1.5">
                      <span className="font-display text-sm lg:text-base font-bold uppercase tracking-wide leading-tight">
                        {m.label}
                      </span>
                      <span className="text-xs lg:text-sm opacity-70 leading-relaxed">
                        {m.description}
                      </span>
                    </div>

                    <div className="relative mt-1 flex items-center gap-1 text-xs lg:text-sm font-medium opacity-0 group-hover/method:opacity-100 transition-all duration-300 translate-y-1 group-hover/method:translate-y-0">
                      <span>{href ? c.go : c.order}</span>
                      <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 transition-transform duration-300 group-hover/method:translate-x-0.5" />
                    </div>
                  </Tag>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      )}

      {orderOpen && (
        <OrderDialog
          onClose={() => onOrderOpenChange(false)}
          title={c.orderDelivery}
          description={c.orderDeliveryDescription}
        />
      )}
    </>
  )
}
