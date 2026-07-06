import { prisma } from "../db/client"
import { NotFoundError } from "../lib/errors"
import type { Prisma } from "@prisma/client"

export type CreateNotificationInput = {
  organizationId: string
  userId: string
  type: "APPOINTMENT_REMINDER" | "QUEUE_CALLED" | "QUEUE_UPDATE" | "CHECK_IN_CONFIRMED" | "SERVICE_COMPLETED" | "PAYMENT_RECEIPT" | "PROMOTION"
  channel: "PUSH" | "SMS" | "EMAIL"
  title: string
  body: string
  data?: Prisma.InputJsonValue
}

export async function listNotifications(
  organizationId: string,
  userId?: string,
  unreadOnly?: boolean
) {
  const where: any = { organizationId }
  if (userId) where.userId = userId
  if (unreadOnly) where.readAt = null

  return prisma.notification.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 50,
  })
}

export async function markAsRead(id: string, organizationId: string) {
  const notification = await prisma.notification.findFirst({
    where: { id, organizationId },
  })
  if (!notification) throw new NotFoundError("Notification", id)

  return prisma.notification.update({
    where: { id },
    data: { readAt: new Date() },
  })
}

export async function markAllAsRead(userId: string, organizationId: string) {
  await prisma.notification.updateMany({
    where: { userId, organizationId, readAt: null },
    data: { readAt: new Date() },
  })
}

export async function createNotification(input: CreateNotificationInput) {
  return prisma.notification.create({ data: input })
}

export async function getUnreadCount(userId: string, organizationId: string) {
  return prisma.notification.count({
    where: { userId, organizationId, readAt: null },
  })
}
