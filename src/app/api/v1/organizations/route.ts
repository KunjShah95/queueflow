import { NextResponse } from "next/server"
import { getSessionFromRequest, unauthorized, forbidden, conflict } from "@/server/lib/api-utils"
import * as orgService from "@/server/services/organization"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const orgs = await orgService.listOrganizations()
  return NextResponse.json({ data: orgs })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  try {
    const body = await request.json()
    const org = await orgService.createOrganization(body)
    return NextResponse.json({ data: org }, { status: 201 })
  } catch (error: any) {
    if (error.code === "CONFLICT") return conflict(error.message)
    throw error
  }
}
