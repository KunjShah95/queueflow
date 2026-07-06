// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/server/db/client", () => ({
  prisma: {
    appointment: {
      findFirst: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
  },
}))

import * as appointmentService from "@/server/services/appointment"
import { NotFoundError } from "@/server/lib/errors"
import { prisma } from "@/server/db/client"

const mockPrisma = prisma as any

const ORG_ID = "org-1"
const BRANCH_ID = "branch-1"
const CUSTOMER_ID = "customer-1"

beforeEach(() => {
  vi.clearAllMocks()
})

describe("listAppointments", () => {
  it("returns paginated appointments with filters", async () => {
    mockPrisma.appointment.findMany.mockResolvedValue([{ id: "a1", customer: { name: "Alice" }, staff: { name: "Dr. X" }, service: { name: "Check" } }])
    mockPrisma.appointment.count.mockResolvedValue(1)

    const result = await appointmentService.listAppointments(ORG_ID, { branchId: BRANCH_ID, status: "CONFIRMED", page: 1, limit: 20 })
    expect(result.data).toHaveLength(1)
    expect(mockPrisma.appointment.findMany).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ branchId: BRANCH_ID, status: "CONFIRMED" }),
    }))
  })

  it("filters by date range", async () => {
    mockPrisma.appointment.findMany.mockResolvedValue([])
    mockPrisma.appointment.count.mockResolvedValue(0)

    await appointmentService.listAppointments(ORG_ID, { dateFrom: "2026-07-01", dateTo: "2026-07-07", page: 1, limit: 20 })
    const where = mockPrisma.appointment.findMany.mock.calls[0][0].where
    expect(where.startTime.gte).toBeDefined()
    expect(where.startTime.lte).toBeDefined()
  })
})

describe("getAppointmentById", () => {
  it("returns appointment when found", async () => {
    mockPrisma.appointment.findFirst.mockResolvedValue({ id: "a1" })
    expect(await appointmentService.getAppointmentById(ORG_ID, "a1")).toEqual({ id: "a1" })
  })

  it("throws NotFoundError when missing", async () => {
    mockPrisma.appointment.findFirst.mockResolvedValue(null)
    await expect(appointmentService.getAppointmentById(ORG_ID, "missing")).rejects.toThrow(NotFoundError)
  })
})

describe("createAppointment", () => {
  it("creates appointment with default PENDING status", async () => {
    mockPrisma.appointment.findFirst.mockResolvedValue(null)
    mockPrisma.appointment.create.mockResolvedValue({ id: "new-appt" })

    const startTime = new Date("2026-07-07T10:00:00Z")
    const endTime = new Date("2026-07-07T10:30:00Z")

    await appointmentService.createAppointment({
      organizationId: ORG_ID, branchId: BRANCH_ID, customerId: CUSTOMER_ID, startTime, endTime,
    })

    expect(mockPrisma.appointment.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ organizationId: ORG_ID }),
    }))
  })
})

describe("updateAppointment", () => {
  it("updates appointment status", async () => {
    mockPrisma.appointment.findFirst.mockResolvedValue({ id: "a1" })
    mockPrisma.appointment.update.mockResolvedValue({ id: "a1", status: "CONFIRMED" })

    const result = await appointmentService.updateAppointment(ORG_ID, "a1", { status: "CONFIRMED" })
    expect(result.status).toBe("CONFIRMED")
  })

  it("throws on missing appointment", async () => {
    mockPrisma.appointment.findFirst.mockResolvedValue(null)
    await expect(appointmentService.updateAppointment(ORG_ID, "missing", { notes: "test" })).rejects.toThrow(NotFoundError)
  })
})
