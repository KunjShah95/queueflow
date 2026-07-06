import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import * as notificationService from "@/server/services/notification"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId") ?? session.userId
  const unreadOnly = searchParams.get("unreadOnly") === "true"

  if (searchParams.get("count") === "true") {
    const count = await notificationService.getUnreadCount(
      userId,
      session.organizationId
    )
    return NextResponse.json({ data: { unreadCount: count } })
  }

  const notifications = await notificationService.listNotifications(
    session.organizationId,
    userId,
    unreadOnly
  )

  return NextResponse.json({ data: notifications })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const body = await request.json()
  const notification = await notificationService.createNotification({
    ...body,
    organizationId: session.organizationId,
  })

  return NextResponse.json({ data: notification }, { status: 201 })
}
