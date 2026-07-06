// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/server/db/client", () => ({
  prisma: {
    user: { count: vi.fn() },
    appointment: { count: vi.fn() },
    queueEntry: { count: vi.fn() },
    paymentTransaction: { aggregate: vi.fn() },
    feedback: { aggregate: vi.fn() },
    branch: { findMany: vi.fn() },
    service: { findMany: vi.fn() },
    $queryRaw: vi.fn(),
  },
}))

import * as analyticsService from "@/server/services/analytics"
import { prisma } from "@/server/db/client"

const mockPrisma = prisma as any
const ORG_ID = "org-1"

beforeEach(() => {
  vi.clearAllMocks()
})

describe("getOrgAnalytics", () => {
  it("returns aggregated analytics", async () => {
    mockPrisma.user.count.mockResolvedValue(200)
    mockPrisma.appointment.count.mockResolvedValue(150)
    mockPrisma.queueEntry.count.mockResolvedValue(80)
    mockPrisma.paymentTransaction.aggregate.mockResolvedValue({ _sum: { amountCents: 50000 } })
    mockPrisma.feedback.aggregate.mockResolvedValue({ _avg: { rating: 4.5 } })
    mockPrisma.branch.findMany.mockResolvedValue([{ id: "b1", name: "Branch 1", _count: { appointments: 50, queueEntries: 20, users: 5 } }])

    const result = await analyticsService.getOrgAnalytics(ORG_ID)
    expect(result.totalCustomers).toBe(200)
    expect(result.totalAppointments).toBe(150)
    expect(result.totalQueueEntries).toBe(80)
    expect(result.revenueCents).toBe(50000)
    expect(result.avgRating).toBe(4.5)
    expect(result.branchBreakdown).toHaveLength(1)
  })
})

describe("getBranchStats", () => {
  it("returns branch-specific metrics", async () => {
    mockPrisma.queueEntry.count.mockResolvedValue(10)
    mockPrisma.appointment.count.mockResolvedValue(15)
    mockPrisma.feedback.aggregate.mockResolvedValue({ _avg: { rating: 4.2 } })
    mockPrisma.service.findMany.mockResolvedValue([])
    mockPrisma.$queryRaw.mockResolvedValue([{ hour: 9, count: 8 }])

    const result = await analyticsService.getBranchStats(ORG_ID, "branch-1")
    expect(result).toHaveProperty("activeQueue")
    expect(result).toHaveProperty("todayAppointments")
    expect(result).toHaveProperty("todayCompleted")
    expect(result).toHaveProperty("avgRating")
  })
})

describe("getStaffPerformance", () => {
  it("returns staff performance metrics", async () => {
    mockPrisma.appointment.count.mockResolvedValue(25)
    mockPrisma.feedback.aggregate.mockResolvedValue({ _avg: { rating: 4.8 } })
    mockPrisma.$queryRaw.mockResolvedValue([{ date: new Date("2026-07-06"), count: 5 }])

    const result = await analyticsService.getStaffPerformance(ORG_ID, "staff-1")
    expect(result.totalServed).toBe(25)
    expect(result.avgRating).toBe(4.8)
    expect(result.dailyStats).toHaveLength(1)
  })
})
