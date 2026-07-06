import { NextResponse } from "next/server"
import { prisma } from "@/server/db/client"
import { verifyPassword } from "@/server/lib/password"
import { createToken, sessionCookieHeader } from "@/server/lib/session"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Email and password are required" } },
        { status: 422 }
      )
    }

    const user = await prisma.user.findFirst({
      where: { email: email.toLowerCase(), deletedAt: null },
    })

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } },
        { status: 401 }
      )
    }

    const valid = await verifyPassword(password, user.passwordHash)
    if (!valid) {
      return NextResponse.json(
        { error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } },
        { status: 401 }
      )
    }

    const token = await createToken({
      userId: user.id,
      organizationId: user.organizationId,
      role: user.role,
      branchId: user.branchId ?? undefined,
    })

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    })

    const response = NextResponse.json({
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          avatar: user.avatar,
          organizationId: user.organizationId,
          branchId: user.branchId,
        },
      },
    })

    response.headers.append("Set-Cookie", sessionCookieHeader(token))
    return response
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" } },
      { status: 500 }
    )
  }
}
