import { NextResponse } from "next/server"
import { prisma } from "@/server/db/client"
import { hashPassword } from "@/server/lib/password"
import { createToken, sessionCookieHeader } from "@/server/lib/session"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, name, organizationId, branchId } = body

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Email, password, and name are required" } },
        { status: 422 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Password must be at least 6 characters" } },
        { status: 422 }
      )
    }

    const existing = await prisma.user.findFirst({
      where: { email: email.toLowerCase(), deletedAt: null },
    })
    if (existing) {
      return NextResponse.json(
        { error: { code: "CONFLICT", message: "A user with this email already exists" } },
        { status: 409 }
      )
    }

    const orgId = organizationId ?? (
      await prisma.organization.findFirst({ where: { deletedAt: null } })
    )?.id
    if (!orgId) {
      return NextResponse.json(
        { error: { code: "BAD_REQUEST", message: "No organization available. Contact admin." } },
        { status: 400 }
      )
    }

    const passwordHash = await hashPassword(password)
    const user = await prisma.user.create({
      data: {
        organizationId: orgId,
        email: email.toLowerCase(),
        passwordHash,
        name,
        role: "CUSTOMER",
        branchId: branchId ?? null,
      },
    })

    const token = await createToken({
      userId: user.id,
      organizationId: user.organizationId,
      role: user.role,
      branchId: user.branchId ?? undefined,
    })

    const response = NextResponse.json(
      {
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
      },
      { status: 201 }
    )

    response.headers.append("Set-Cookie", sessionCookieHeader(token))
    return response
  } catch (error) {
    console.error("Register error:", error)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" } },
      { status: 500 }
    )
  }
}
