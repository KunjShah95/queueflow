import { prisma } from "../db/client"
import { NotFoundError, ConflictError, ValidationError } from "../lib/errors"

export type CreateAppointmentInput = {
  organizationId: string
  branchId: string
  customerId: string
  staffId?: string
  serviceId?: string
  startTime: Date
  endTime: Date
  notes?: string
}

export type UpdateAppointmentInput = Partial<
  Omit<CreateAppointmentInput, "organizationId">
> & { status?: string }

function byOrg(organizationId: string) {
  return { organizationId, deletedAt: null }
}

export async function listAppointments(
  organizationId: string,
  params: {
    branchId?: string
    customerId?: string
    staffId?: string
    status?: string
    dateFrom?: string
    dateTo?: string
    page: number
    limit: number
  }
) {
  const where: any = {
    ...byOrg(organizationId),
    ...(params.branchId ? { branchId: params.branchId } : {}),
    ...(params.customerId ? { customerId: params.customerId } : {}),
    ...(params.staffId ? { staffId: params.staffId } : {}),
    ...(params.status ? { status: params.status } : {}),
    ...(params.dateFrom || params.dateTo
      ? {
          startTime: {
            ...(params.dateFrom ? { gte: new Date(params.dateFrom) } : {}),
            ...(params.dateTo ? { lte: new Date(params.dateTo) } : {}),
          },
        }
      : {}),
  }

  const [data, total] = await Promise.all([
    prisma.appointment.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true, email: true, avatar: true } },
        staff: { select: { id: true, name: true, avatar: true } },
        service: { select: { id: true, name: true, durationMinutes: true, priceCents: true } },
      },
      orderBy: { startTime: "asc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
    }),
    prisma.appointment.count({ where }),
  ])

  return { data, total }
}

export async function getAppointmentById(organizationId: string, id: string) {
  const appointment = await prisma.appointment.findFirst({
    where: { ...byOrg(organizationId), id },
    include: {
      customer: { select: { id: true, name: true, email: true, avatar: true, phone: true } },
      staff: { select: { id: true, name: true, avatar: true } },
      service: { select: { id: true, name: true, durationMinutes: true, priceCents: true, currency: true } },
      feedback: true,
      payment: true,
    },
  })
  if (!appointment) throw new NotFoundError("Appointment", id)
  return appointment
}

export async function createAppointment(input: CreateAppointmentInput) {
  const conflicting = await prisma.appointment.findFirst({
    where: {
      branchId: input.branchId,
      staffId: input.staffId,
      status: { in: ["PENDING", "CONFIRMED", "IN_PROGRESS"] },
      deletedAt: null,
      OR: [
        { startTime: { lt: input.endTime }, endTime: { gt: input.startTime } },
      ],
    },
  })
  if (conflicting) {
    throw new ConflictError("This time slot overlaps with an existing appointment")
  }

  return prisma.appointment.create({
    data: {
      organizationId: input.organizationId,
      branchId: input.branchId,
      customerId: input.customerId,
      staffId: input.staffId,
      serviceId: input.serviceId,
      startTime: input.startTime,
      endTime: input.endTime,
      notes: input.notes,
    },
    include: {
      customer: { select: { id: true, name: true, email: true } },
      service: { select: { id: true, name: true, durationMinutes: true } },
    },
  })
}

export async function updateAppointment(
  organizationId: string,
  id: string,
  input: UpdateAppointmentInput
) {
  await getAppointmentById(organizationId, id)

  const data: any = { ...input }
  return prisma.appointment.update({
    where: { id },
    data,
    include: {
      customer: { select: { id: true, name: true, email: true } },
      service: { select: { id: true, name: true, durationMinutes: true } },
    },
  })
}

export async function cancelAppointment(
  organizationId: string,
  id: string,
  reason?: string
) {
  await getAppointmentById(organizationId, id)
  return prisma.appointment.update({
    where: { id },
    data: { status: "CANCELLED", cancelledAt: new Date(), cancelReason: reason },
  })
}

export async function deleteAppointment(organizationId: string, id: string) {
  await getAppointmentById(organizationId, id)
  return prisma.appointment.update({
    where: { id },
    data: { deletedAt: new Date() },
  })
}
