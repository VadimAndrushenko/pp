import type { Metadata } from "next"

import { NotFoundContent } from "@/components/layout/not-found-content"

export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: true },
}

export default function SiteNotFound() {
  return <NotFoundContent />
}
