import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import { getStaffPerformance } from "@/server/services/analytics"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ staffId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { staffId } = await params
  const stats = await getStaffPerformance(session.organizationId, staffId)
  return NextResponse.json({ data: stats })
}
