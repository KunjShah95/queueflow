import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import * as appointmentService from "@/server/services/appointment"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ appointmentId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { appointmentId } = await params
  try {
    const appointment = await appointmentService.getAppointmentById(
      session.organizationId,
      appointmentId
    )
    return NextResponse.json({ data: appointment })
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
  { params }: { params: Promise<{ appointmentId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { appointmentId } = await params
  const body = await request.json()

  const appointment = await appointmentService.updateAppointment(
    session.organizationId,
    appointmentId,
    body
  )

  return NextResponse.json({ data: appointment })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ appointmentId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { appointmentId } = await params
  const { searchParams } = new URL(request.url)
  const reason = searchParams.get("reason") ?? undefined

  const appointment = await appointmentService.cancelAppointment(
    session.organizationId,
    appointmentId,
    reason
  )

  return NextResponse.json({ data: appointment })
}
