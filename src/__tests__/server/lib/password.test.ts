// @vitest-environment node
import { describe, it, expect } from "vitest"
import { hashPassword, verifyPassword } from "@/server/lib/password"

describe("hashPassword / verifyPassword", () => {
  it("hashes and verifies a password correctly", async () => {
    const hash = await hashPassword("my-password")
    expect(hash).toBeTruthy()
    expect(hash).not.toBe("my-password")
    const valid = await verifyPassword("my-password", hash)
    expect(valid).toBe(true)
  })

  it("rejects wrong password", async () => {
    const hash = await hashPassword("correct-pw")
    const valid = await verifyPassword("wrong-pw", hash)
    expect(valid).toBe(false)
  })
})
