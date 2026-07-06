import { prisma } from "../db/client"
import { NotFoundError } from "../lib/errors"

export type CreateServiceInput = {
  organizationId: string
  branchId?: string
  name: string
  description?: string
  durationMinutes: number
  priceCents: number
  currency?: string
  category?: string
  maxQueueSize?: number
  bufferMinutes?: number
}

export type UpdateServiceInput = Partial<
  Omit<CreateServiceInput, "organizationId">
>

const serviceSelect = {
  id: true,
  organizationId: true,
  branchId: true,
  name: true,
  description: true,
  durationMinutes: true,
  priceCents: true,
  currency: true,
  category: true,
  isActive: true,
  maxQueueSize: true,
  bufferMinutes: true,
  createdAt: true,
  updatedAt: true,
} as const

function byOrg(organizationId: string) {
  return { organizationId, deletedAt: null }
}

export async function listServices(
  organizationId: string,
  branchId?: string,
  category?: string
) {
  return prisma.service.findMany({
    where: {
      ...byOrg(organizationId),
      ...(branchId ? { branchId } : {}),
      ...(category ? { category } : {}),
    },
    select: serviceSelect,
    orderBy: { name: "asc" },
  })
}

export async function getServiceById(organizationId: string, id: string) {
  const service = await prisma.service.findFirst({
    where: { ...byOrg(organizationId), id },
    select: { ...serviceSelect, staffServices: { include: { staff: { select: { id: true, name: true, avatar: true } } } } },
  })
  if (!service) throw new NotFoundError("Service", id)
  return service
}

export async function createService(input: CreateServiceInput) {
  return prisma.service.create({
    data: {
      organizationId: input.organizationId,
      branchId: input.branchId,
      name: input.name,
      description: input.description,
      durationMinutes: input.durationMinutes,
      priceCents: input.priceCents,
      currency: input.currency ?? "usd",
      category: input.category,
      maxQueueSize: input.maxQueueSize,
      bufferMinutes: input.bufferMinutes ?? 0,
    },
    select: serviceSelect,
  })
}

export async function updateService(
  organizationId: string,
  id: string,
  input: UpdateServiceInput
) {
  await getServiceById(organizationId, id)
  return prisma.service.update({
    where: { id },
    data: input,
    select: serviceSelect,
  })
}

export async function deleteService(organizationId: string, id: string) {
  await getServiceById(organizationId, id)
  return prisma.service.update({
    where: { id },
    data: { deletedAt: new Date() },
  })
}
