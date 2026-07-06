import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
} from "@/server/lib/api-utils"
import { getBranchStats } from "@/server/services/analytics"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ branchId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { branchId } = await params
  const stats = await getBranchStats(session.organizationId, branchId)
  return NextResponse.json({ data: stats })
}
