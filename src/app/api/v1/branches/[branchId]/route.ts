import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  forbidden,
  notFound,
} from "@/server/lib/api-utils"
import { prisma } from "@/server/db/client"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ branchId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { branchId } = await params
  const branch = await prisma.branch.findFirst({
    where: {
      id: branchId,
      organizationId: session.organizationId,
      deletedAt: null,
    },
    include: {
      services: { where: { deletedAt: null, isActive: true } },
    },
  })

  if (!branch) return notFound("Branch not found")

  return NextResponse.json({ data: branch })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ branchId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { branchId } = await params
  const body = await request.json()

  const branch = await prisma.branch.update({
    where: { id: branchId },
    data: body,
  })

  return NextResponse.json({ data: branch })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ branchId: string }> }
) {
  const session = await getSessionFromRequest(request)
  if (!session || !["OWNER", "ADMIN"].includes(session.role)) {
    return forbidden()
  }

  const { branchId } = await params
  await prisma.branch.update({
    where: { id: branchId },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ data: { message: "Branch deleted" } })
}
