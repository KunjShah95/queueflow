// @vitest-environment node
import { describe, it, expect, beforeAll } from "vitest"
import { createToken, verifyToken, getTokenFromCookies, sessionCookieHeader, clearSessionCookieHeader } from "@/server/lib/session"

beforeAll(() => {
  process.env.JWT_SECRET = "test-secret-for-session-tests"
})

describe("createToken / verifyToken", () => {
  const payload = {
    userId: "user-1",
    organizationId: "org-1",
    role: "ADMIN" as const,
    branchId: "branch-1",
  }

  it("creates and verifies a valid JWT", async () => {
    const token = await createToken(payload)
    expect(typeof token).toBe("string")
    const decoded = await verifyToken(token)
    expect(decoded).not.toBeNull()
    expect(decoded!.userId).toBe("user-1")
    expect(decoded!.organizationId).toBe("org-1")
    expect(decoded!.role).toBe("ADMIN")
    expect(decoded!.branchId).toBe("branch-1")
  })

  it("creates token without optional branchId", async () => {
    const { branchId: _, ...partial } = payload
    const token = await createToken(partial as any)
    const decoded = await verifyToken(token)
    expect(decoded).not.toBeNull()
    expect(decoded!.branchId).toBeUndefined()
  })

  it("returns null for expired/invalid token", async () => {
    const result = await verifyToken("invalid-token-string")
    expect(result).toBeNull()
  })

  it("returns null for tampered token", async () => {
    const token = await createToken(payload)
    const parts = token.split(".")
    const tampered = [parts[0], parts[1], "tampered-signature"].join(".")
    const result = await verifyToken(tampered)
    expect(result).toBeNull()
  })
})

describe("getTokenFromCookies", () => {
  it("extracts token from cookie string", () => {
    const cookie = "other=val; qflow_session=my-token-value; another=val2"
    expect(getTokenFromCookies(cookie)).toBe("my-token-value")
  })

  it("returns null when no session cookie", () => {
    expect(getTokenFromCookies("other=val")).toBeNull()
  })

  it("handles empty cookie string", () => {
    expect(getTokenFromCookies("")).toBeNull()
  })
})

describe("sessionCookieHeader / clearSessionCookieHeader", () => {
  it("builds set-cookie header with token", () => {
    const header = sessionCookieHeader("token123")
    expect(header).toContain("qflow_session=token123")
    expect(header).toContain("HttpOnly")
    expect(header).toContain("Secure")
    expect(header).toContain("Max-Age=86400")
  })

  it("builds clear cookie header", () => {
    const header = clearSessionCookieHeader()
    expect(header).toContain("qflow_session=")
    expect(header).toContain("Max-Age=0")
  })
})
