import { verifyToken, type SessionPayload } from "@/server/lib/session"

export interface SessionUser {
  id: string
  email: string
  name: string
  role: string
  avatar?: string
  organizationId: string
  branchId?: string
}

const DEMO_ADMIN_EMAIL = "admin@queueflow.ai"
const DEMO_ADMIN_PASSWORD = "admin123"
const DEMO_STAFF_EMAIL = "staff@queueflow.ai"
const DEMO_STAFF_PASSWORD = "staff123"

export function authenticate(
  email: string,
  password: string
): SessionUser | null {
  if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
    return {
      id: "demo-admin",
      email,
      name: "Alex Johnson",
      role: "admin",
      organizationId: "",
    }
  }
  if (email === DEMO_STAFF_EMAIL && password === DEMO_STAFF_PASSWORD) {
    return {
      id: "demo-staff",
      email,
      name: "Dr. Sarah Okafor",
      role: "staff",
      organizationId: "",
    }
  }
  if (email.includes("@") && password.length >= 3) {
    const name = email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
    return {
      id: `demo-${email.split("@")[0]}`,
      email,
      name,
      role: "customer",
      organizationId: "",
    }
  }
  return null
}

export function encodeSession(user: SessionUser): string {
  const payload = btoa(JSON.stringify(user))
  return `qflow_session=${payload}; Path=/; Max-Age=86400; SameSite=Lax`
}

export function clearSessionCookie(): string {
  return "qflow_session=; Path=/; Max-Age=0; SameSite=Lax"
}

export function parseSession(cookieString: string | null): SessionUser | null {
  if (!cookieString) return null
  try {
    const raw = cookieString
      .split(";")
      .find((c) => c.trim().startsWith("qflow_session="))
    if (!raw) return null
    const value = raw.split("=")[1]
    if (!value) return null
    return JSON.parse(atob(value))
  } catch {
    return null
  }
}

export const PROTECTED_ROUTES = ["/admin", "/staff", "/customer", "/onboarding"] as const
