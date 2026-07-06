import { prisma } from "../db/client"
import { NotFoundError, ConflictError } from "../lib/errors"

export type CreateOrganizationInput = {
  name: string
  slug: string
  logo?: string
  website?: string
  timezone?: string
}

export type UpdateOrganizationInput = Partial<
  Omit<CreateOrganizationInput, "slug">
>

export async function listOrganizations() {
  return prisma.organization.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  })
}

export async function getOrganizationById(id: string) {
  const org = await prisma.organization.findUnique({
    where: { id, deletedAt: null },
    include: { branches: { where: { deletedAt: null, isActive: true } } },
  })
  if (!org) throw new NotFoundError("Organization", id)
  return org
}

export async function getOrganizationBySlug(slug: string) {
  const org = await prisma.organization.findUnique({
    where: { slug, deletedAt: null },
    include: { branches: { where: { deletedAt: null, isActive: true } } },
  })
  if (!org) throw new NotFoundError("Organization", slug)
  return org
}

export async function createOrganization(input: CreateOrganizationInput) {
  const existing = await prisma.organization.findUnique({
    where: { slug: input.slug },
  })
  if (existing) throw new ConflictError(`Organization with slug '${input.slug}' already exists`)

  return prisma.organization.create({
    data: {
      name: input.name,
      slug: input.slug,
      logo: input.logo,
      website: input.website,
      timezone: input.timezone ?? "UTC",
    },
  })
}

export async function updateOrganization(
  id: string,
  input: UpdateOrganizationInput
) {
  await getOrganizationById(id)
  return prisma.organization.update({
    where: { id },
    data: input,
  })
}

export async function deleteOrganization(id: string) {
  await getOrganizationById(id)
  return prisma.organization.update({
    where: { id },
    data: { deletedAt: new Date() },
  })
}
