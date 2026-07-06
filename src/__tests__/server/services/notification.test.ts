// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/server/db/client", () => ({
  prisma: {
    notification: {
      findFirst: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
  },
}))

import * as notificationService from "@/server/services/notification"
import { NotFoundError } from "@/server/lib/errors"
import { prisma } from "@/server/db/client"

const mockPrisma = prisma as any

const ORG_ID = "org-1"
const USER_ID = "user-1"

beforeEach(() => {
  vi.clearAllMocks()
})

describe("listNotifications", () => {
  it("lists notifications for org", async () => {
    mockPrisma.notification.findMany.mockResolvedValue([{ id: "n1", title: "Test" }])
    const result = await notificationService.listNotifications(ORG_ID)
    expect(result).toHaveLength(1)
  })

  it("filters by userId and unread", async () => {
    mockPrisma.notification.findMany.mockResolvedValue([])
    await notificationService.listNotifications(ORG_ID, USER_ID, true)
    const where = mockPrisma.notification.findMany.mock.calls[0][0].where
    expect(where.userId).toBe(USER_ID)
    expect(where.readAt).toBeNull()
  })
})

describe("createNotification", () => {
  it("creates notification with all fields", async () => {
    mockPrisma.notification.create.mockResolvedValue({ id: "n1" })

    const result = await notificationService.createNotification({
      organizationId: ORG_ID, userId: USER_ID, type: "QUEUE_CALLED", channel: "PUSH",
      title: "You're next!", body: "Please proceed to counter 3", data: { ticketNumber: 42 },
    })

    expect(result).toEqual({ id: "n1" })
    expect(mockPrisma.notification.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ type: "QUEUE_CALLED", title: "You're next!" }),
    })
  })
})

describe("markAsRead", () => {
  it("marks notification as read", async () => {
    mockPrisma.notification.findFirst.mockResolvedValue({ id: "n1", readAt: null })
    mockPrisma.notification.update.mockResolvedValue({ id: "n1", readAt: new Date() })

    const result = await notificationService.markAsRead("n1", ORG_ID)
    expect(result.readAt).toBeInstanceOf(Date)
  })

  it("throws on missing notification", async () => {
    mockPrisma.notification.findFirst.mockResolvedValue(null)
    await expect(notificationService.markAsRead("missing", ORG_ID)).rejects.toThrow(NotFoundError)
  })
})

describe("markAllAsRead", () => {
  it("updates all unread notifications for user", async () => {
    await notificationService.markAllAsRead(USER_ID, ORG_ID)
    expect(mockPrisma.notification.updateMany).toHaveBeenCalledWith({
      where: { userId: USER_ID, organizationId: ORG_ID, readAt: null },
      data: { readAt: expect.any(Date) },
    })
  })
})

describe("getUnreadCount", () => {
  it("returns count", async () => {
    mockPrisma.notification.count.mockResolvedValue(3)
    expect(await notificationService.getUnreadCount(USER_ID, ORG_ID)).toBe(3)
  })
})
