import { NextResponse } from "next/server"
import { prisma } from "@/server/db/client"
import { logger } from "@/server/lib/logger"

export async function GET() {
  const checks: Record<string, string> = {}
  let healthy = true

  try {
    await prisma.$queryRaw`SELECT 1`
    checks.database = "ok"
  } catch (error) {
    checks.database = "error"
    healthy = false
    logger.error({ error }, "Health check: database failed")
  }

  const status = healthy ? 200 : 503
  return NextResponse.json(
    {
      status: healthy ? "healthy" : "unhealthy",
      timestamp: new Date().toISOString(),
      checks,
    },
    { status }
  )
}
