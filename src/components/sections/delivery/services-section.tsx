"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { Card } from "@/components/ui/card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { DELIVERY_SERVICES } from "@/config/delivery"
import { useContent, useLocale } from "@/components/providers/locale-provider"
import { withLocale } from "@/lib/locale"
import {
  DeliveryMethodDialog,
  type DeliveryDialogPhase,
} from "./delivery-method-dialog"

export function ServicesSection() {
  const c = useContent().delivery
  const locale = useLocale()
  const services = DELIVERY_SERVICES.map((service, index) => ({
    ...service,
    items: c.serviceItems[index],
    href: service.href ? withLocale(service.href, locale) : undefined,
  }))
  const [phase, setPhase] = useState<DeliveryDialogPhase>("idle")
  const [orderOpen, setOrderOpen] = useState(false)

  const open = useCallback(() => setPhase("entering"), [])
  const close = useCallback(() => setPhase("leaving"), [])

  useEffect(() => {
    if (phase !== "entering") return
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    const id = requestAnimationFrame(() => setPhase("open"))
    return () => cancelAnimationFrame(id)
  }, [phase])

  useEffect(() => {
    if (phase !== "leaving") return
    const id = setTimeout(() => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
      setPhase("idle")
    }, 350)
    return () => clearTimeout(id)
  }, [phase])

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.servicesEyebrow}
        title={c.servicesTitle}
        accent={c.servicesAccent}
        className="mb-5 lg:mb-6"
      />
      <div className="grid grid-cols-2 gap-11 max-lg:gap-6 max-sm:gap-3">
        {services.map((service) => (
          <div key={service.image}>
            <Card
              as={service.href ? "a" : "div"}
              href={service.href}
              onClick={service.href ? undefined : open}
              className="group p-0 flex flex-col h-full overflow-hidden transition-all duration-500 ease-out hover:scale-100 active:scale-95 hover:-translate-y-2 hover:shadow-accent cursor-pointer"
            >
              <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden max-lg:aspect-[3/2] max-[500px]:aspect-square max-sm:aspect-[2/3]">
                <Image
                  src={service.image}
                  alt={service.items.join(", ")}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 z-10 flex flex-col flex-1 gap-2 p-5 max-[500px]:p-3 max-sm:inset-x-0 max-sm:mx-auto max-sm:w-fit max-sm:items-center max-sm:text-center">
                <h3 className="flex items-center justify-center gap-3 text-center text-3xl font-display font-bold uppercase tracking-tight text-text-primary max-lg:text-2xl max-[570px]:flex-col max-[570px]:gap-1 max-[570px]:text-sm max-[570px]:leading-tight max-[360px]:text-[13px] max-sm:text-base">
                  <span>{service.items.join(", ")}</span>
                  <ArrowRight
                    className="w-14 h-14 lg:w-16 lg:h-16 text-accent transition-transform duration-500 group-hover:translate-x-1.5 max-lg:w-12 max-lg:h-12 max-[570px]:w-7 max-[570px]:h-7"
                    strokeWidth={2}
                  />
                </h3>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <DeliveryMethodDialog
        phase={phase}
        orderOpen={orderOpen}
        onClose={close}
        onOrderOpenChange={setOrderOpen}
      />
    </Section>
  )
}
