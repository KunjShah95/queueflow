import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
  notFound,
} from "@/server/lib/api-utils"
import * as orgService from "@/server/services/organization"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orgId: string }> }
) {
  const session = await getSessionFromRequest(_request)
  if (!session) return unauthorized()

  const { orgId } = await params
  try {
    const org = await orgService.getOrganizationById(orgId)
    return NextResponse.json({ data: org })
  } catch (error: any) {
    if (error.code === "NOT_FOUND") return notFound(error.message)
    throw error
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ orgId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { orgId } = await params
  const body = await request.json()
  const org = await orgService.updateOrganization(orgId, body)
  return NextResponse.json({ data: org })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ orgId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || session.role !== "OWNER") return forbidden()

  const { orgId } = await params
  await orgService.deleteOrganization(orgId)
  return NextResponse.json({ data: { message: "Organization deleted" } })
}
