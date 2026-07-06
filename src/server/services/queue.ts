import { prisma } from "../db/client"
import { NotFoundError, ConflictError } from "../lib/errors"

export type CreateQueueEntryInput = {
  organizationId: string
  branchId: string
  customerId: string
  serviceId?: string
  partySize?: number
  notes?: string
}

export type UpdateQueueEntryInput = {
  status?: "WAITING" | "CALLED" | "IN_SERVICE" | "COMPLETED" | "SKIPPED" | "CANCELLED"
  staffId?: string
  notes?: string
}

function byOrg(organizationId: string) {
  return { organizationId }
}

async function getNextTicketNumber(
  organizationId: string,
  branchId: string
): Promise<number> {
  const lastEntry = await prisma.queueEntry.findFirst({
    where: { branchId },
    orderBy: { ticketNumber: "desc" },
    select: { ticketNumber: true },
  })
  return (lastEntry?.ticketNumber ?? 0) + 1
}

async function getNextPosition(
  organizationId: string,
  branchId: string
): Promise<number> {
  const lastInQueue = await prisma.queueEntry.findFirst({
    where: { branchId, status: { in: ["WAITING", "CALLED"] } },
    orderBy: { position: "desc" },
    select: { position: true },
  })
  return (lastInQueue?.position ?? 0) + 1
}

export async function listQueueEntries(
  organizationId: string,
  params: {
    branchId?: string
    status?: string
    staffId?: string
    page: number
    limit: number
  }
) {
  const where: any = {
    ...byOrg(organizationId),
    ...(params.branchId ? { branchId: params.branchId } : {}),
    ...(params.status ? { status: params.status } : {}),
    ...(params.staffId ? { staffId: params.staffId } : {}),
  }

  const [data, total] = await Promise.all([
    prisma.queueEntry.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true, email: true, avatar: true, phone: true } },
        service: { select: { id: true, name: true, durationMinutes: true } },
      },
      orderBy: { position: "asc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
    }),
    prisma.queueEntry.count({ where }),
  ])

  return { data, total }
}

export async function getQueueEntryById(organizationId: string, id: string) {
  const entry = await prisma.queueEntry.findFirst({
    where: { ...byOrg(organizationId), id },
    include: {
      customer: { select: { id: true, name: true, email: true, avatar: true, phone: true } },
      service: { select: { id: true, name: true, durationMinutes: true } },
    },
  })
  if (!entry) throw new NotFoundError("QueueEntry", id)
  return entry
}

export async function getActiveQueue(
  organizationId: string,
  branchId: string
) {
  return prisma.queueEntry.findMany({
    where: {
      branchId,
      status: { in: ["WAITING", "CALLED", "IN_SERVICE"] },
    },
    include: {
      customer: { select: { id: true, name: true, email: true, avatar: true } },
      service: { select: { id: true, name: true, durationMinutes: true } },
    },
    orderBy: { position: "asc" },
  })
}

export async function createQueueEntry(input: CreateQueueEntryInput) {
  const [ticketNumber, position] = await Promise.all([
    getNextTicketNumber(input.organizationId, input.branchId),
    getNextPosition(input.organizationId, input.branchId),
  ])

  return prisma.queueEntry.create({
    data: {
      organizationId: input.organizationId,
      branchId: input.branchId,
      customerId: input.customerId,
      serviceId: input.serviceId,
      ticketNumber,
      position,
      partySize: input.partySize ?? 1,
      notes: input.notes,
    },
    include: {
      customer: { select: { id: true, name: true, email: true } },
      service: { select: { id: true, name: true } },
    },
  })
}

export async function updateQueueEntry(
  organizationId: string,
  id: string,
  input: UpdateQueueEntryInput
) {
  await getQueueEntryById(organizationId, id)

  const data: any = { ...input }
  if (input.status === "CALLED") data.calledAt = new Date()
  if (input.status === "IN_SERVICE") data.serviceStartedAt = new Date()
  if (input.status === "COMPLETED") data.completedAt = new Date()

  return prisma.queueEntry.update({
    where: { id },
    data,
    include: {
      customer: { select: { id: true, name: true, email: true } },
      service: { select: { id: true, name: true } },
    },
  })
}

export async function callNextInQueue(
  organizationId: string,
  branchId: string
) {
  const next = await prisma.queueEntry.findFirst({
    where: { branchId, status: "WAITING" },
    orderBy: { position: "asc" },
  })
  if (!next) throw new NotFoundError("No waiting entries in queue")

  return updateQueueEntry(organizationId, next.id, { status: "CALLED" })
}

export async function getQueueStats(organizationId: string, branchId: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [waiting, inService, completedToday] = await Promise.all([
    prisma.queueEntry.count({
      where: { branchId, status: "WAITING" },
    }),
    prisma.queueEntry.count({
      where: { branchId, status: "IN_SERVICE" },
    }),
    prisma.queueEntry.count({
      where: { branchId, status: "COMPLETED", completedAt: { gte: today } },
    }),
  ])

  return { waiting, inService, completedToday }
}
