import { describe, it, expect } from "vitest";
import {
  authenticate,
  encodeSession,
  parseSession,
  clearSessionCookie,
  type SessionUser,
} from "@/lib/auth";

describe("authenticate", () => {
  it("returns admin user for admin credentials", () => {
    const result = authenticate("admin@queueflow.ai", "admin123");
    expect(result).toMatchObject({
      email: "admin@queueflow.ai",
      name: "Alex Johnson",
      role: "admin",
    });
  });

  it("returns staff user for staff credentials", () => {
    const result = authenticate("staff@queueflow.ai", "staff123");
    expect(result).toMatchObject({
      email: "staff@queueflow.ai",
      name: "Dr. Sarah Okafor",
      role: "staff",
    });
  });

  it("returns customer for any valid email with 3+ char password", () => {
    const result = authenticate("test@example.com", "pass123");
    expect(result).not.toBeNull();
    expect(result!.role).toBe("customer");
    expect(result!.email).toBe("test@example.com");
    // Name is derived from the local part of the email (before @), capitalised
    expect(result!.name).toBe("Test");
  });

  it("derives a human-readable name from email local part", () => {
    const result = authenticate("john.doe@test.com", "abc123");
    // The local part "john.doe" has separators replaced with spaces then capitalised
    expect(result!.name).toBe("John Doe");
  });

  it("falls through to customer for known email with wrong password", () => {
    // Known emails with wrong password still match the catch-all customer rule
    const result = authenticate("admin@queueflow.ai", "wrongpassword");
    expect(result).not.toBeNull();
    expect(result!.role).toBe("customer");
    expect(result!.name).toBe("Admin");
  });

  it("returns null for short password", () => {
    const result = authenticate("test@example.com", "ab");
    expect(result).toBeNull();
  });

  it("returns null for invalid email format", () => {
    const result = authenticate("not-an-email", "password123");
    expect(result).toBeNull();
  });
});

describe("encodeSession / parseSession roundtrip", () => {
  const adminUser: SessionUser = {
    email: "admin@queueflow.ai",
    name: "Alex Johnson",
    role: "admin",
  };

  it("encodes a session and parses it back", () => {
    const cookie = encodeSession(adminUser);
    expect(cookie).toContain("qflow_session=");
    expect(cookie).toContain("Path=/");
    expect(cookie).toContain("Max-Age=86400");

    const parsed = parseSession(cookie);
    expect(parsed).toEqual(adminUser);
  });

  it("parses a cookie from a full cookie string", () => {
    const cookie = encodeSession(adminUser);
    const parsed = parseSession(cookie);
    expect(parsed).toEqual(adminUser);
  });

  it("returns null for malformed cookie values", () => {
    expect(parseSession("qflow_session=invalid-base64")).toBeNull();
  });

  it("returns null for empty cookie string", () => {
    expect(parseSession("")).toBeNull();
  });

  it("returns null for null cookie string", () => {
    expect(parseSession(null)).toBeNull();
  });

  it("returns null when cookie doesn't contain session key", () => {
    expect(parseSession("other_cookie=value")).toBeNull();
  });

  it("includes role in encoded and decoded session", () => {
    const staffUser: SessionUser = {
      email: "staff@queueflow.ai",
      name: "Dr. Sarah Okafor",
      role: "staff",
    };
    const cookie = encodeSession(staffUser);
    const parsed = parseSession(cookie);
    expect(parsed?.role).toBe("staff");
  });
});

describe("clearSessionCookie", () => {
  it("returns a cookie that expires immediately", () => {
    const result = clearSessionCookie();
    expect(result).toContain("qflow_session=");
    expect(result).toContain("Max-Age=0");
  });
});

describe("parseSession with cookie string edge cases", () => {
  it("parses session from a cookie string with multiple cookies", () => {
    const session: SessionUser = {
      email: "admin@queueflow.ai",
      name: "Alex Johnson",
      role: "admin",
    };
    const sessionCookie = encodeSession(session);
    const multiCookie = `other=value; ${sessionCookie}; another=thing`;
    const parsed = parseSession(multiCookie);
    expect(parsed).toEqual(session);
  });
});
