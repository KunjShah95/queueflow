import { NextResponse } from "next/server"
import { verifyToken, getTokenFromCookies, type SessionPayload } from "./session"
import { handleApiError } from "./errors"

export interface PaginationParams {
  page: number
  limit: number
  skip: number
}

export function parsePagination(searchParams: URLSearchParams): PaginationParams {
  const rawPage = parseInt(searchParams.get("page") ?? "1", 10)
  const rawLimit = parseInt(searchParams.get("limit") ?? "20", 10)
  const page = Math.max(1, isNaN(rawPage) ? 1 : rawPage)
  const limit = Math.min(100, Math.max(1, isNaN(rawLimit) ? 20 : rawLimit))
  return { page, limit, skip: (page - 1) * limit }
}

export interface PaginatedMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export function paginatedMeta(
  total: number,
  params: PaginationParams
): PaginatedMeta {
  return {
    page: params.page,
    limit: params.limit,
    total,
    totalPages: Math.ceil(total / params.limit),
  }
}

export async function getSessionFromRequest(
  request: Request
): Promise<SessionPayload | null> {
  const cookieString = request.headers.get("cookie") ?? ""
  const token = getTokenFromCookies(cookieString)
  if (!token) return null
  return verifyToken(token)
}

export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status })
}

export function errorBody(error: unknown) {
  const { status, body } = handleApiError(error)
  return NextResponse.json(body, { status })
}

export function unauthorized() {
  return NextResponse.json(
    { error: { code: "UNAUTHORIZED", message: "Authentication required" } },
    { status: 401 }
  )
}

export function forbidden(message = "Insufficient permissions") {
  return NextResponse.json(
    { error: { code: "FORBIDDEN", message } },
    { status: 403 }
  )
}

export function notFound(message = "Resource not found") {
  return NextResponse.json(
    { error: { code: "NOT_FOUND", message } },
    { status: 404 }
  )
}

export function conflict(message: string) {
  return NextResponse.json(
    { error: { code: "CONFLICT", message } },
    { status: 409 }
  )
}

export function validationError(message: string) {
  return NextResponse.json(
    { error: { code: "VALIDATION_ERROR", message } },
    { status: 422 }
  )
}
