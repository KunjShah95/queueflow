import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
  conflict,
} from "@/server/lib/api-utils"
import * as userService from "@/server/services/user"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const role = searchParams.get("role") ?? undefined

  const users = await userService.listUsers(session.organizationId, role)
  return NextResponse.json({ data: users })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const body = await request.json()
  try {
    const user = await userService.createUser({
      ...body,
      organizationId: session.organizationId,
    })
    return NextResponse.json({ data: user }, { status: 201 })
  } catch (error: any) {
    if (error.code === "CONFLICT") return conflict(error.message)
    throw error
  }
}
