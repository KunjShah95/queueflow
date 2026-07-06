import { prisma } from "../db/client"
import { NotFoundError, ConflictError, ValidationError } from "../lib/errors"
import { hashPassword } from "../lib/password"

export type CreateUserInput = {
  organizationId: string
  email: string
  password: string
  name: string
  role: "OWNER" | "ADMIN" | "STAFF" | "CUSTOMER"
  branchId?: string
  phone?: string
  avatar?: string
}

export type UpdateUserInput = Partial<
  Omit<CreateUserInput, "organizationId" | "password">
> & { password?: string }

const userSelect = {
  id: true,
  organizationId: true,
  email: true,
  name: true,
  role: true,
  avatar: true,
  phone: true,
  isActive: true,
  branchId: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
} as const

function byOrg(organizationId: string) {
  return { organizationId, deletedAt: null }
}

export async function listUsers(organizationId: string, role?: string) {
  return prisma.user.findMany({
    where: { ...byOrg(organizationId), ...(role ? { role: role as any } : {}) },
    select: userSelect,
    orderBy: { createdAt: "desc" },
  })
}

export async function getUserById(organizationId: string, id: string) {
  const user = await prisma.user.findFirst({
    where: { ...byOrg(organizationId), id },
    select: { ...userSelect, staffServices: { include: { service: true } } },
  })
  if (!user) throw new NotFoundError("User", id)
  return user
}

export async function getUserByEmail(organizationId: string, email: string) {
  return prisma.user.findFirst({
    where: { ...byOrg(organizationId), email: email.toLowerCase() },
  })
}

export async function createUser(input: CreateUserInput) {
  const existing = await getUserByEmail(input.organizationId, input.email)
  if (existing) throw new ConflictError("A user with this email already exists")

  const passwordHash = await hashPassword(input.password)

  return prisma.user.create({
    data: {
      organizationId: input.organizationId,
      email: input.email.toLowerCase(),
      passwordHash,
      name: input.name,
      role: input.role,
      branchId: input.branchId,
      phone: input.phone,
      avatar: input.avatar,
    },
    select: userSelect,
  })
}

export async function updateUser(
  organizationId: string,
  id: string,
  input: UpdateUserInput
) {
  await getUserById(organizationId, id)

  const data: any = { ...input }
  if (input.password) {
    data.passwordHash = await hashPassword(input.password)
  }
  delete data.password

  return prisma.user.update({
    where: { id },
    data,
    select: userSelect,
  })
}

export async function deleteUser(organizationId: string, id: string) {
  await getUserById(organizationId, id)
  return prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() },
  })
}

export async function updateLastLogin(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { lastLoginAt: new Date() },
  })
}
