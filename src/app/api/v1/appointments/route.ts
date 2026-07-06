import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  parsePagination,
  paginatedMeta,
  conflict,
} from "@/server/lib/api-utils"
import * as appointmentService from "@/server/services/appointment"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const pagination = parsePagination(searchParams)

  const result = await appointmentService.listAppointments(
    session.organizationId,
    {
      branchId: searchParams.get("branchId") ?? undefined,
      customerId: searchParams.get("customerId") ?? undefined,
      staffId: searchParams.get("staffId") ?? undefined,
      status: searchParams.get("status") ?? undefined,
      dateFrom: searchParams.get("dateFrom") ?? undefined,
      dateTo: searchParams.get("dateTo") ?? undefined,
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
  try {
    const appointment = await appointmentService.createAppointment({
      organizationId: session.organizationId,
      branchId: body.branchId,
      customerId: body.customerId ?? session.userId,
      staffId: body.staffId,
      serviceId: body.serviceId,
      startTime: new Date(body.startTime),
      endTime: new Date(body.endTime),
      notes: body.notes,
    })

    return NextResponse.json({ data: appointment }, { status: 201 })
  } catch (error: any) {
    if (error.code === "CONFLICT") return conflict(error.message)
    throw error
  }
}
