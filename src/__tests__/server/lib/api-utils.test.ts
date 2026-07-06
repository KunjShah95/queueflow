// @vitest-environment node
import { describe, it, expect } from "vitest"
import { parsePagination, paginatedMeta } from "@/server/lib/api-utils"

describe("parsePagination", () => {
  it("uses defaults when no params", () => {
    const params = parsePagination(new URLSearchParams(""))
    expect(params.page).toBe(1)
    expect(params.limit).toBe(20)
    expect(params.skip).toBe(0)
  })

  it("parses page and limit", () => {
    const params = parsePagination(new URLSearchParams("page=3&limit=10"))
    expect(params.page).toBe(3)
    expect(params.limit).toBe(10)
    expect(params.skip).toBe(20)
  })

  it("clamps limit to max 100", () => {
    const params = parsePagination(new URLSearchParams("limit=999"))
    expect(params.limit).toBe(100)
  })

  it("ensures minimum page of 1", () => {
    const params = parsePagination(new URLSearchParams("page=0"))
    expect(params.page).toBe(1)
  })

  it("ensures minimum limit of 1", () => {
    const params = parsePagination(new URLSearchParams("limit=0"))
    expect(params.limit).toBe(1)
  })

  it("handles non-numeric values gracefully", () => {
    const params = parsePagination(new URLSearchParams("page=abc&limit=xyz"))
    expect(params.page).toBe(1)
    expect(params.limit).toBe(20)
  })
})

describe("paginatedMeta", () => {
  it("calculates meta from total and params", () => {
    const params = { page: 2, limit: 10, skip: 10 }
    const meta = paginatedMeta(50, params)
    expect(meta.page).toBe(2)
    expect(meta.limit).toBe(10)
    expect(meta.total).toBe(50)
    expect(meta.totalPages).toBe(5)
  })

  it("handles 0 total", () => {
    const meta = paginatedMeta(0, { page: 1, limit: 20, skip: 0 })
    expect(meta.totalPages).toBe(0)
  })
})
