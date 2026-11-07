import Image from "next/image"
import { NeonHeading } from "@/components/ui/neon-heading"
import type { HeroSectionData } from "@/lib/transformData"

interface HeroSectionProps {
  hero: HeroSectionData
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative section-py">
      <div className="relative">
        <div className="flex flex-col lg:w-[40%]">
          <div
            className="mb-6 animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            <h1 className="mb-4 text-5xl font-display font-bold uppercase leading-[1.1] tracking-tight max-lg:text-4xl max-sm:text-[6.5vw]">
              <span className="text-white">{hero.title.text}</span>{" "}
              <span className="text-accent">{hero.title.accent}</span>
            </h1>
            <div className="mb-3 h-0.5 w-16 bg-accent" />
            <p className="max-w-lg text-base font-display uppercase leading-relaxed tracking-wider text-white max-[450px]:text-sm md:text-2xl min-[450]:max-md:max-w-[250px]">
              {hero.cuisines.split("•").map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <span className="text-accent">•</span>
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </p>
          </div>

          <div
            className="animate-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            <NeonHeading
              prefix={hero.neonSlogan.line1}
              accent1={hero.neonSlogan.accent1}
              accent2={hero.neonSlogan.accent2}
              subtitle={hero.neonSlogan.subtitle}
              align="left"
            />
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 right-0 -z-10 h-full animate-fade-in max-lg:translate-y-15 max-[450px]:max-h-[75%] max-[450px]:translate-y-14"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative h-full rounded-card transition-all duration-500 max-lg:left-24 max-sm:left-10 sm:right-0">
            <Image
              src="/images/people.webp"
              alt="People"
              width={800}
              height={600}
              className="h-full object-contain"
              priority
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-bg via-bg/0 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
