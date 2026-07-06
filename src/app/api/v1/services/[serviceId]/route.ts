import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
} from "@/server/lib/api-utils"
import * as serviceService from "@/server/services/service"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ serviceId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { serviceId } = await params
  try {
    const service = await serviceService.getServiceById(
      session.organizationId,
      serviceId
    )
    return NextResponse.json({ data: service })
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
  { params }: { params: Promise<{ serviceId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { serviceId } = await params
  const body = await request.json()
  const service = await serviceService.updateService(
    session.organizationId,
    serviceId,
    body
  )

  return NextResponse.json({ data: service })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ serviceId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { serviceId } = await params
  await serviceService.deleteService(session.organizationId, serviceId)
  return NextResponse.json({ data: { message: "Service deleted" } })
}
