import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import * as notificationService from "@/server/services/notification"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ notificationId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { notificationId } = await params
  const notification = await notificationService.markAsRead(
    notificationId,
    session.organizationId
  )

  return NextResponse.json({ data: notification })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  if (searchParams.get("markAllRead") === "true") {
    await notificationService.markAllAsRead(
      session.userId,
      session.organizationId
    )
    return NextResponse.json({ data: { message: "All marked as read" } })
  }

  return unauthorized()
}
