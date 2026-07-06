import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
} from "@/server/lib/api-utils"
import * as userService from "@/server/services/user"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { userId } = await params
  try {
    const user = await userService.getUserById(session.organizationId, userId)
    return NextResponse.json({ data: user })
  } catch (error: any) {
    if (error.code === "NOT_FOUND") {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: error.message } },
        { status: 404 }
      )
    }
    throw error
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { userId } = await params
  if (session.userId !== userId && !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden("Cannot modify other users")
  }

  const body = await request.json()
  const user = await userService.updateUser(
    session.organizationId,
    userId,
    body
  )
  return NextResponse.json({ data: user })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { userId } = await params
  await userService.deleteUser(session.organizationId, userId)
  return NextResponse.json({ data: { message: "User deleted" } })
}
