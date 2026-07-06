import { NextResponse } from "next/server"
import { verifyToken, getTokenFromCookies, type SessionPayload } from "../lib/session"

export async function getSessionFromCookies(
  cookieString: string
): Promise<SessionPayload | null> {
  const token = getTokenFromCookies(cookieString)
  if (!token) return null
  return verifyToken(token)
}

export async function apiAuth(
  request: Request
): Promise<{ session: SessionPayload | null }> {
  const cookieHeader = request.headers.get("cookie") ?? ""
  const session = await getSessionFromCookies(cookieHeader)
  return { session }
}
