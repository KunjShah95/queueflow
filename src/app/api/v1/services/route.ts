import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
} from "@/server/lib/api-utils"
import * as serviceService from "@/server/services/service"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const branchId = searchParams.get("branchId") ?? undefined
  const category = searchParams.get("category") ?? undefined

  const services = await serviceService.listServices(
    session.organizationId,
    branchId,
    category
  )

  return NextResponse.json({ data: services })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const body = await request.json()
  const service = await serviceService.createService({
    ...body,
    organizationId: session.organizationId,
  })

  return NextResponse.json({ data: service }, { status: 201 })
}
