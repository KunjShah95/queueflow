import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import * as queueService from "@/server/services/queue"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ entryId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { entryId } = await params
  const body = await request.json()

  const entry = await queueService.updateQueueEntry(
    session.organizationId,
    entryId,
    body
  )

  return NextResponse.json({ data: entry })
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ entryId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { entryId } = await params
  try {
    const entry = await queueService.getQueueEntryById(
      session.organizationId,
      entryId
    )
    return NextResponse.json({ data: entry })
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
