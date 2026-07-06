import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import { getOrgAnalytics } from "@/server/services/analytics"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return unauthorized()
  }

  const analytics = await getOrgAnalytics(session.organizationId)
  return NextResponse.json({ data: analytics })
}
