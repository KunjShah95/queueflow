import { NextResponse } from "next/server"
import {
  getSessionFromRequest,
  unauthorized,
  validationError,
} from "@/server/lib/api-utils"
import { prisma } from "@/server/db/client"

export async function GET(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const { searchParams } = new URL(request.url)
  const appointmentId = searchParams.get("appointmentId")

  const where: any = { organizationId: session.organizationId }
  if (appointmentId) where.appointmentId = appointmentId

  const feedback = await prisma.feedback.findMany({
    where,
    include: {
      customer: { select: { id: true, name: true, avatar: true } },
      appointment: {
        select: {
          id: true,
          service: { select: { name: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  })

  return NextResponse.json({ data: feedback })
}

export async function POST(request: Request) {
  const session = await getSessionFromRequest(request)
  if (!session) return unauthorized()

  const body = await request.json()

  if (!body.appointmentId || !body.rating) {
    return validationError("appointmentId and rating are required")
  }

  if (body.rating < 1 || body.rating > 5) {
    return validationError("Rating must be between 1 and 5")
  }

  const feedback = await prisma.feedback.create({
    data: {
      organizationId: session.organizationId,
      appointmentId: body.appointmentId,
      customerId: body.customerId ?? session.userId,
      rating: body.rating,
      comment: body.comment,
    },
    include: {
      customer: { select: { id: true, name: true } },
    },
  })

  return NextResponse.json({ data: feedback }, { status: 201 })
}
