import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const store = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  request: NextRequest,
  options: { max: number; windowMs: number } = { max: 100, windowMs: 60000 }
): NextResponse | null {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"

  const now = Date.now()
  const key = `${ip}:${request.nextUrl.pathname}`
  const entry = store.get(key)

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + options.windowMs })
    return null
  }

  entry.count++
  if (entry.count > options.max) {
    return new NextResponse(
      JSON.stringify({
        error: { code: "RATE_LIMITED", message: "Too many requests" },
      }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)),
        },
      }
    )
  }

  return null
}
