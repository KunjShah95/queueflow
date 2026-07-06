import { prisma } from "../db/client"

export async function getBranchStats(organizationId: string, branchId: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const weekAgo = new Date(today)
  weekAgo.setDate(weekAgo.getDate() - 7)

  const [
    activeQueue,
    todayAppointments,
    todayCompleted,
    weekAppointments,
    avgRating,
    popularServices,
    peakHours,
  ] = await Promise.all([
    prisma.queueEntry.count({
      where: { branchId, status: { in: ["WAITING", "CALLED"] } },
    }),
    prisma.appointment.count({
      where: {
        branchId,
        organizationId,
        startTime: { gte: today },
        deletedAt: null,
      },
    }),
    prisma.queueEntry.count({
      where: {
        branchId,
        status: "COMPLETED",
        completedAt: { gte: today },
      },
    }),
    prisma.appointment.count({
      where: {
        branchId,
        organizationId,
        startTime: { gte: weekAgo },
        deletedAt: null,
      },
    }),
    prisma.feedback.aggregate({
      where: {
        organizationId,
        appointment: { branchId },
      },
      _avg: { rating: true },
    }),
    prisma.service.findMany({
      where: { organizationId, branchId, deletedAt: null, isActive: true },
      include: {
        _count: {
          select: {
            appointments: { where: { startTime: { gte: weekAgo } } },
            queueEntries: { where: { checkInAt: { gte: today } } },
          },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.$queryRaw`
      SELECT EXTRACT(HOUR FROM start_time) as hour, COUNT(*) as count
      FROM appointments
      WHERE branch_id = ${branchId}
        AND start_time >= ${weekAgo}
        AND deleted_at IS NULL
      GROUP BY hour
      ORDER BY count DESC
      LIMIT 5
    `,
  ])

  return {
    activeQueue,
    todayAppointments,
    todayCompleted,
    weekAppointments,
    avgRating: avgRating._avg.rating ?? 0,
    popularServices,
    peakHours,
  }
}

export async function getStaffPerformance(
  organizationId: string,
  staffId: string
) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const weekAgo = new Date(today)
  weekAgo.setDate(weekAgo.getDate() - 7)

  const [totalServed, avgDuration, rating, dailyStats] = await Promise.all([
    prisma.appointment.count({
      where: {
        staffId,
        organizationId,
        status: "COMPLETED",
        startTime: { gte: weekAgo },
        deletedAt: null,
      },
    }),
    prisma.appointment.count({
      where: {
        staffId,
        organizationId,
        status: "COMPLETED",
        startTime: { gte: weekAgo },
        deletedAt: null,
      },
    }),
    prisma.feedback.aggregate({
      where: {
        organizationId,
        appointment: { staffId },
      },
      _avg: { rating: true },
    }),
    prisma.$queryRaw`
      SELECT DATE(start_time) as date, COUNT(*) as count
      FROM appointments
      WHERE staff_id = ${staffId}
        AND start_time >= ${weekAgo}
        AND deleted_at IS NULL
      GROUP BY DATE(start_time)
      ORDER BY date ASC
    `,
  ])

  return {
    totalServed,
    avgRating: rating._avg.rating ?? 0,
    dailyStats,
  }
}

export async function getOrgAnalytics(organizationId: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const thirtyDaysAgo = new Date(today)
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const [
    totalCustomers,
    totalAppointments,
    totalQueueEntries,
    revenue,
    avgRating,
    noShowRate,
    branchBreakdown,
  ] = await Promise.all([
    prisma.user.count({
      where: { organizationId, role: "CUSTOMER", deletedAt: null },
    }),
    prisma.appointment.count({
      where: { organizationId, startTime: { gte: thirtyDaysAgo }, deletedAt: null },
    }),
    prisma.queueEntry.count({
      where: { organizationId, checkInAt: { gte: today } },
    }),
    prisma.paymentTransaction.aggregate({
      where: {
        organizationId,
        status: "SUCCEEDED",
        createdAt: { gte: thirtyDaysAgo },
      },
      _sum: { amountCents: true },
    }),
    prisma.feedback.aggregate({
      where: { organizationId },
      _avg: { rating: true },
    }),
    prisma.appointment.count({
      where: {
        organizationId,
        status: "NO_SHOW",
        startTime: { gte: thirtyDaysAgo },
        deletedAt: null,
      },
    }),
    prisma.branch.findMany({
      where: { organizationId, deletedAt: null },
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            appointments: { where: { startTime: { gte: thirtyDaysAgo }, deletedAt: null } },
            queueEntries: { where: { checkInAt: { gte: today } } },
            users: { where: { role: "STAFF", deletedAt: null } },
          },
        },
      },
    }),
  ])

  const totalAppointmentsWithNoShow =
    totalAppointments > 0
      ? totalAppointments + noShowRate
      : 0

  return {
    totalCustomers,
    totalAppointments,
    totalQueueEntries,
    revenueCents: revenue._sum.amountCents ?? 0,
    avgRating: avgRating._avg.rating ?? 0,
    noShowRate:
      totalAppointmentsWithNoShow > 0
        ? Math.round((noShowRate / totalAppointmentsWithNoShow) * 100)
        : 0,
    branchBreakdown,
    period: {
      from: thirtyDaysAgo.toISOString(),
      to: today.toISOString(),
    },
  }
}
