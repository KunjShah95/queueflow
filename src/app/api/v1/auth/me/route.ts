import { NextResponse } from "next/server"
import { prisma } from "@/server/db/client"
import { getSessionFromRequest, unauthorized, notFound } from "@/server/lib/api-utils"

export async function GET(request: Request) {
  try {
    const session = await getSessionFromRequest(request)
    if (!session) return unauthorized()

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar: true,
        phone: true,
        organizationId: true,
        branchId: true,
        isActive: true,
      },
    })

    if (!user) return notFound("User not found")

    return NextResponse.json({ data: user })
  } catch (error) {
    console.error("Me error:", error)
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" } },
      { status: 500 }
    )
  }
}
