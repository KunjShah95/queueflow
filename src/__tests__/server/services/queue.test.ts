// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/server/db/client", () => ({
  prisma: {
    queueEntry: {
      findFirst: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
  },
}))

import * as queueService from "@/server/services/queue"
import { NotFoundError } from "@/server/lib/errors"
import { prisma } from "@/server/db/client"

const mockPrisma = prisma as any

const ORG_ID = "org-1"
const BRANCH_ID = "branch-1"
const CUSTOMER_ID = "customer-1"
const SERVICE_ID = "service-1"

beforeEach(() => {
  vi.clearAllMocks()
})

describe("listQueueEntries", () => {
  it("returns paginated entries", async () => {
    mockPrisma.queueEntry.findMany.mockResolvedValue([
      { id: "q1", ticketNumber: 1, customer: { name: "Alice" }, service: { name: "Consultation" } },
      { id: "q2", ticketNumber: 2, customer: { name: "Bob" }, service: { name: "Check-up" } },
    ])
    mockPrisma.queueEntry.count.mockResolvedValue(10)

    const result = await queueService.listQueueEntries(ORG_ID, { page: 1, limit: 20 })
    expect(result.data).toHaveLength(2)
    expect(result.total).toBe(10)
  })

  it("filters by branch and status", async () => {
    mockPrisma.queueEntry.findMany.mockResolvedValue([])
    mockPrisma.queueEntry.count.mockResolvedValue(0)

    await queueService.listQueueEntries(ORG_ID, { branchId: BRANCH_ID, status: "WAITING", page: 1, limit: 10 })

    const where = mockPrisma.queueEntry.findMany.mock.calls[0][0].where
    expect(where.branchId).toBe(BRANCH_ID)
    expect(where.status).toBe("WAITING")
  })
})

describe("createQueueEntry", () => {
  it("creates entry with next ticket number and position", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValueOnce({ ticketNumber: 5 }).mockResolvedValueOnce({ position: 3 })
    mockPrisma.queueEntry.create.mockResolvedValue({ id: "new-q", ticketNumber: 6, position: 4 })

    const entry = await queueService.createQueueEntry({
      organizationId: ORG_ID, branchId: BRANCH_ID, customerId: CUSTOMER_ID, serviceId: SERVICE_ID, partySize: 2,
    })

    expect(entry.ticketNumber).toBe(6)
    expect(entry.position).toBe(4)
  })
})

describe("getQueueEntryById", () => {
  it("returns entry when found", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue({ id: "q1" })
    expect(await queueService.getQueueEntryById(ORG_ID, "q1")).toBeDefined()
  })

  it("throws NotFoundError when not found", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue(null)
    await expect(queueService.getQueueEntryById(ORG_ID, "missing")).rejects.toThrow(NotFoundError)
  })
})

describe("updateQueueEntry", () => {
  it("updates status and sets timestamps", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue({ id: "q1" })
    mockPrisma.queueEntry.update.mockResolvedValue({ id: "q1", status: "CALLED" })

    await queueService.updateQueueEntry(ORG_ID, "q1", { status: "CALLED" })
    const data = mockPrisma.queueEntry.update.mock.calls[0][0].data
    expect(data.status).toBe("CALLED")
    expect(data.calledAt).toBeInstanceOf(Date)
  })

  it("throws on missing entry", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue(null)
    await expect(queueService.updateQueueEntry(ORG_ID, "missing", { status: "CALLED" })).rejects.toThrow(NotFoundError)
  })
})

describe("callNextInQueue", () => {
  it("calls the next waiting entry", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue({ id: "next-q" })
    mockPrisma.queueEntry.update.mockResolvedValue({ id: "next-q", status: "CALLED" })

    const result = await queueService.callNextInQueue(ORG_ID, BRANCH_ID)
    expect(result.status).toBe("CALLED")
  })

  it("throws when queue is empty", async () => {
    mockPrisma.queueEntry.findFirst.mockResolvedValue(null)
    await expect(queueService.callNextInQueue(ORG_ID, BRANCH_ID)).rejects.toThrow(NotFoundError)
  })
})

describe("getActiveQueue", () => {
  it("returns active entries ordered by position", async () => {
    mockPrisma.queueEntry.findMany.mockResolvedValue([{ id: "q1" }])
    const result = await queueService.getActiveQueue(ORG_ID, BRANCH_ID)
    expect(result).toHaveLength(1)
  })
})

describe("getQueueStats", () => {
  it("returns waiting, inService, and completedToday counts", async () => {
    mockPrisma.queueEntry.count.mockResolvedValueOnce(5).mockResolvedValueOnce(2).mockResolvedValueOnce(18)

    const stats = await queueService.getQueueStats(ORG_ID, BRANCH_ID)
    expect(stats.waiting).toBe(5)
    expect(stats.inService).toBe(2)
    expect(stats.completedToday).toBe(18)
  })
})
