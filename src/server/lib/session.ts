import { SignJWT, jwtVerify, type JWTPayload } from "jose"

export interface SessionPayload extends JWTPayload {
  userId: string
  organizationId: string
  role: "OWNER" | "ADMIN" | "STAFF" | "CUSTOMER"
  branchId?: string
}

const getSecret = () => {
  const secret = process.env.JWT_SECRET
  if (!secret) return new TextEncoder().encode("dev-secret-do-not-use-in-production")
  return new TextEncoder().encode(secret)
}

export async function createToken(payload: SessionPayload): Promise<string> {
  return new SignJWT(payload as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecret())
}

export async function verifyToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret())
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

export function getTokenFromCookies(cookieString: string): string | null {
  const cookies = Object.fromEntries(
    cookieString.split(";").map((c) => {
      const [k, ...v] = c.trim().split("=")
      return [k, v.join("=")]
    })
  )
  return cookies["qflow_session"] ?? null
}

export function sessionCookieHeader(token: string): string {
  return `qflow_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`
}

export function clearSessionCookieHeader(): string {
  return "qflow_session=; Path=/; Max-Age=0; SameSite=Lax"
}
