import { NextResponse } from "next/server"
import { clearSessionCookieHeader } from "@/server/lib/session"

export async function POST() {
  const response = NextResponse.json({ data: { message: "Logged out successfully" } })
  response.headers.append("Set-Cookie", clearSessionCookieHeader())
  return response
}
