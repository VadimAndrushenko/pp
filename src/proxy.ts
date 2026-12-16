import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { DEFAULT_LOCALE, LOCALES, getLocale } from "./i18n/config"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isAPI = pathname.startsWith("/api")
  const isAdmin = pathname.startsWith("/admin")
  const isStatic = pathname.startsWith("/_next")
  const isPayload = pathname.startsWith("/payload")
  const hasExt = pathname.includes(".")

  if (isAPI || isAdmin || isStatic || isPayload || hasExt) {
    return NextResponse.next()
  }

  const segments = pathname.split("/").filter(Boolean)
  const firstSegment = segments[0] || ""

  const requestHeaders = new Headers(request.headers)

  if ((LOCALES as readonly string[]).includes(firstSegment)) {
    if (firstSegment === DEFAULT_LOCALE) {
      const url = request.nextUrl.clone()
      url.pathname =
        pathname.replace(new RegExp(`^/${DEFAULT_LOCALE}(?=/|$)`), "") || "/"
      return NextResponse.redirect(url)
    }
    requestHeaders.set("x-locale", getLocale(firstSegment))
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  requestHeaders.set("x-locale", DEFAULT_LOCALE)

  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } })
}

export const config = {
  matcher: ["/((?!api|admin|_next|payload|favicon).*)"],
}
