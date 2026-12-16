"use client"

import Link from "next/link"

import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { SITE_NAME } from "@/lib/seo/config"
import { withLocale } from "@/lib/locale"

export function NotFoundContent() {
  const locale = useLocale()
  const dict = useDictionary()

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center font-body text-white antialiased">
      <p className="font-display text-7xl leading-none text-accent drop-shadow-accent sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl uppercase tracking-wider sm:text-3xl">
        {dict.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-white/60">{dict.notFound.description}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={withLocale("/", locale)}
          className="rounded-full bg-accent px-6 py-3 font-display uppercase tracking-wider text-black transition-colors hover:bg-accent-hover"
        >
          {dict.notFound.home}
        </Link>
        <Link
          href={withLocale("/menu", locale)}
          className="rounded-full border border-border-soft px-6 py-3 font-display uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
        >
          {dict.common.menu}
        </Link>
        <Link
          href={withLocale("/events", locale)}
          className="rounded-full border border-border-soft px-6 py-3 font-display uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
        >
          {dict.common.events}
        </Link>
      </div>
      <p className="mt-10 text-sm text-white/40">{SITE_NAME}</p>
    </div>
  )
}
