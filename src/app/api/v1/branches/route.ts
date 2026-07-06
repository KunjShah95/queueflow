import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
} from "@/server/lib/api-utils"
import { prisma } from "@/server/db/client"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const organizationId =
    searchParams.get("organizationId") ?? session.organizationId

  const branches = await prisma.branch.findMany({
    where: { organizationId, deletedAt: null },
    orderBy: { name: "asc" },
  })

  return NextResponse.json({ data: branches })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const body = await request.json()
  const branch = await prisma.branch.create({
    data: {
      organizationId: session.organizationId,
      name: body.name,
      slug: body.slug,
      address: body.address,
      city: body.city,
      state: body.state,
      zip: body.zip,
      phone: body.phone,
      email: body.email,
      latitude: body.latitude,
      longitude: body.longitude,
      timezone: body.timezone ?? "UTC",
      settings: body.settings ?? {},
    },
  })

  return NextResponse.json({ data: branch }, { status: 201 })
}
