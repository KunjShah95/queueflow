/**
 * Simple auth utilities for the QueueFlow demo app.
 * In production, replace with a real auth provider (NextAuth, Clerk, etc.).
 */

export interface SessionUser {
  email: string;
  name: string;
  role: "admin" | "staff" | "customer";
  avatar?: string;
}

const SESSION_COOKIE = "qflow_session";
const DEMO_ADMIN_EMAIL = "admin@queueflow.ai";
const DEMO_ADMIN_PASSWORD = "admin123";
const DEMO_STAFF_EMAIL = "staff@queueflow.ai";
const DEMO_STAFF_PASSWORD = "staff123";

/** Check if a set of credentials matches demo users. */
export function authenticate(
  email: string,
  password: string
): SessionUser | null {
  if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
    return { email, name: "Alex Johnson", role: "admin" };
  }
  if (email === DEMO_STAFF_EMAIL && password === DEMO_STAFF_PASSWORD) {
    return { email, name: "Dr. Sarah Okafor", role: "staff" };
  }
  // Demo mode: any valid-looking email works as a customer
  if (email.includes("@") && password.length >= 3) {
    const name = email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { email, name, role: "customer" };
  }
  return null;
}

/** Serialise a session user into a cookie string. */
export function encodeSession(user: SessionUser): string {
  const payload = btoa(JSON.stringify(user));
  // Cookie lasts 24 hours, httpOnly for middleware
  return `${SESSION_COOKIE}=${payload}; Path=/; Max-Age=86400; SameSite=Lax`;
}

/** Clear the session cookie. */
export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/** Parse a session from a cookie string (used in middleware). */
export function parseSession(cookieString: string | null): SessionUser | null {
  if (!cookieString) return null;
  try {
    const raw = cookieString
      .split(";")
      .find((c) => c.trim().startsWith(SESSION_COOKIE + "="));
    if (!raw) return null;
    const value = raw.split("=")[1];
    if (!value) return null;
    return JSON.parse(atob(value));
  } catch {
    return null;
  }
}

/** Routes that require authentication */
export const PROTECTED_ROUTES = ["/admin", "/staff", "/customer", "/onboarding"] as const;
