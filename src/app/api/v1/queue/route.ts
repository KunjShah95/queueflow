import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  parsePagination,
  paginatedMeta,
} from "@/server/lib/api-utils"
import * as queueService from "@/server/services/queue"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const branchId = searchParams.get("branchId")
  const status = searchParams.get("status") ?? undefined

  if (searchParams.get("active") === "true" && branchId) {
    const entries = await queueService.getActiveQueue(
      session.organizationId,
      branchId
    )
    const stats = await queueService.getQueueStats(
      session.organizationId,
      branchId
    )
    return NextResponse.json({ data: { entries, stats } })
  }

  const pagination = parsePagination(searchParams)
  const result = await queueService.listQueueEntries(
    session.organizationId,
    {
      branchId: branchId ?? undefined,
      status,
      page: pagination.page,
      limit: pagination.limit,
    }
  )

  return NextResponse.json({
    data: result.data,
    meta: paginatedMeta(result.total, pagination),
  })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const body = await request.json()
  const entry = await queueService.createQueueEntry({
    organizationId: session.organizationId,
    branchId: body.branchId,
    customerId: body.customerId ?? session.userId,
    serviceId: body.serviceId,
    partySize: body.partySize,
    notes: body.notes,
  })

  return NextResponse.json({ data: entry }, { status: 201 })
}
