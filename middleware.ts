import { NextResponse, type NextRequest } from "next/server"
import { verifyToken, getTokenFromCookies } from "@/server/lib/session"

const LOGIN_URL = "/auth/login"

const PROTECTED_ROUTES = ["/admin", "/staff", "/customer", "/onboarding"]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  )

  if (!isProtected) {
    return NextResponse.next()
  }

  const cookieString = request.cookies.toString()
  const token = getTokenFromCookies(cookieString)
  let session = null
  if (token) {
    session = await verifyToken(token)
  }

  if (!session) {
    const loginUrl = new URL(LOGIN_URL, request.url)
    loginUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (pathname.startsWith("/admin") && !["OWNER", "ADMIN"].includes(session.role)) {
    const loginUrl = new URL(LOGIN_URL, request.url)
    loginUrl.searchParams.set(
      "error",
      "You need admin privileges to access that page"
    )
    return NextResponse.redirect(loginUrl)
  }

  if (pathname.startsWith("/staff") && session.role !== "STAFF" && session.role !== "ADMIN") {
    const loginUrl = new URL(LOGIN_URL, request.url)
    loginUrl.searchParams.set(
      "error",
      "You need staff privileges to access that page"
    )
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/staff/:path*",
    "/customer/:path*",
    "/onboarding/:path*",
  ],
}
