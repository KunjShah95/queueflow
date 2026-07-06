// @vitest-environment node
import { describe, it, expect } from "vitest"
import {
  AppError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  ConflictError,
  ValidationError,
  RateLimitError,
  handleApiError,
} from "@/server/lib/errors"

describe("AppError hierarchy", () => {
  it("AppError sets code, status, and message", () => {
    const err = new AppError("TEST_ERROR", 418, "I'm a teapot")
    expect(err.code).toBe("TEST_ERROR")
    expect(err.status).toBe(418)
    expect(err.message).toBe("I'm a teapot")
    expect(err.name).toBe("AppError")
  })

  it("NotFoundError formats message with resource and id", () => {
    const err = new NotFoundError("User", "abc-123")
    expect(err.code).toBe("NOT_FOUND")
    expect(err.status).toBe(404)
    expect(err.message).toBe("User with id 'abc-123' not found")
  })

  it("NotFoundError formats message without id", () => {
    const err = new NotFoundError("Appointment")
    expect(err.message).toBe("Appointment not found")
  })

  it("UnauthorizedError defaults message", () => {
    const err = new UnauthorizedError()
    expect(err.code).toBe("UNAUTHORIZED")
    expect(err.status).toBe(401)
    expect(err.message).toBe("Authentication required")
  })

  it("ForbiddenError defaults message", () => {
    const err = new ForbiddenError()
    expect(err.code).toBe("FORBIDDEN")
    expect(err.status).toBe(403)
    expect(err.message).toBe("Insufficient permissions")
  })

  it("ConflictError sets message", () => {
    const err = new ConflictError("Email already taken")
    expect(err.code).toBe("CONFLICT")
    expect(err.status).toBe(409)
    expect(err.message).toBe("Email already taken")
  })

  it("ValidationError stores details", () => {
    const err = new ValidationError("Invalid input", { field: "email", reason: "bad format" })
    expect(err.code).toBe("VALIDATION_ERROR")
    expect(err.status).toBe(422)
    expect(err.details).toEqual({ field: "email", reason: "bad format" })
  })

  it("RateLimitError sets 429", () => {
    const err = new RateLimitError()
    expect(err.code).toBe("RATE_LIMITED")
    expect(err.status).toBe(429)
  })
})

describe("handleApiError", () => {
  it("formats AppError correctly", () => {
    const err = new NotFoundError("Resource")
    const { status, body } = handleApiError(err)
    expect(status).toBe(404)
    expect(body.error.code).toBe("NOT_FOUND")
    expect(body.error.message).toBe("Resource not found")
  })

  it("returns 500 for unknown errors", () => {
    const { status, body } = handleApiError(new Error("something broke"))
    expect(status).toBe(500)
    expect(body.error.code).toBe("INTERNAL_ERROR")
  })

  it("includes details when present", () => {
    const err = new ValidationError("bad", { x: 1 })
    const { body } = handleApiError(err)
    expect(body.error.details).toEqual({ x: 1 })
  })
})
