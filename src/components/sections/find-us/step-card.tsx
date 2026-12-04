import Image from "next/image"

interface StepCardProps {
  n: number
  title: string
  desc: string
  img: string
  alt: string
}

export function StepCard({ n, title, desc, img, alt }: StepCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-card border border-border-soft bg-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_40px_color-mix(in_srgb,var(--color-accent)_20%,transparent)]">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={img}
          alt={alt}
          fill
          sizes="(max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-accent/40 blur-md" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xl font-black text-black shadow-[0_0_20px_var(--color-accent-dim)] sm:h-14 sm:w-14 sm:text-2xl">
              {n}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="whitespace-pre-line font-black uppercase leading-[1.05] tracking-tight text-base sm:text-xl md:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-sm font-semibold leading-snug text-accent sm:mt-3 sm:text-base">
          {desc}
        </p>
      </div>
    </div>
  )
}
