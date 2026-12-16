import { Check } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

export function BookingFormSuccess() {
  const f = useDictionary().bookingForm
  return (
    <div className="relative overflow-hidden rounded-card border border-accent/40 bg-gradient-to-br from-accent/10 via-white/[0.02] to-transparent p-8 text-center md:p-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_18%,transparent)]"
      />
      <div className="relative">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_50%,transparent)]">
          <Check className="h-8 w-8 text-black" strokeWidth={3} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
          {f.successTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-white/75">{f.successText}</p>
        <p className="mt-6 text-xs uppercase tracking-widest text-white/45">
          {f.successHint}
        </p>
      </div>
    </div>
  )
}
