"use client"

import { useEffect, useState } from "react"
import { api } from "./client"

export interface DashboardMetrics {
  revenueToday: string
  avgWaitTime: string
  totalBookings: string
  staffEfficiency: string
}

export interface QueueEntry {
  id: string
  name: string
  service: string
  branch: string
  wait: string
  status: string
  tone: "brand" | "live" | "danger" | "warn" | "neutral"
}

export interface BranchStat {
  name: string
  count: number
  wait: string
  status: string
  color: string
}

export interface StaffScheduleItem {
  time: string
  name: string
  service: string
  duration: string
  status: string
  tone: "brand" | "live" | "danger" | "warn" | "neutral"
}

export interface CustomerAppointment {
  id: string
  service: string
  staff: string
  date: string
  time: string
  status: string
  tone: "brand" | "live" | "danger" | "warn" | "neutral"
}

const MOCK_METRICS: DashboardMetrics = {
  revenueToday: "$14,250",
  avgWaitTime: "18m",
  totalBookings: "342",
  staffEfficiency: "94/100",
}

const MOCK_QUEUE: QueueEntry[] = [
  { id: "#1042", name: "Sarah Jenkins", service: "Consultation", branch: "Northside", wait: "24m", status: "Delayed", tone: "danger" },
  { id: "#1043", name: "Michael Chen", service: "Standard", branch: "Downtown", wait: "12m", status: "Live", tone: "live" },
  { id: "#1044", name: "Emily Davis", service: "Premium", branch: "Downtown", wait: "5m", status: "Live", tone: "live" },
  { id: "#1045", name: "Robert Kim", service: "Consultation", branch: "Westside", wait: "18m", status: "Waiting", tone: "brand" },
  { id: "#1046", name: "Lisa Park", service: "Check-up", branch: "South Loop", wait: "8m", status: "Waiting", tone: "brand" },
]

const MOCK_BRANCHES: BranchStat[] = [
  { name: "Downtown Flagship", count: 12, wait: "5m", status: "efficient", color: "bg-success-600" },
  { name: "Northside", count: 8, wait: "15m", status: "normal", color: "bg-brand-500" },
  { name: "Westside Hub", count: 15, wait: "45m", status: "overloaded", color: "bg-danger-500" },
  { name: "South Loop", count: 6, wait: "22m", status: "delayed", color: "bg-warn-600" },
]

const MOCK_SCHEDULE: StaffScheduleItem[] = [
  { time: "09:00", name: "Amelia Ford", service: "Annual Physical", duration: "30 min", status: "Completed", tone: "neutral" },
  { time: "09:45", name: "Noah Patel", service: "Follow-up Consultation", duration: "20 min", status: "Completed", tone: "neutral" },
  { time: "10:30", name: "Lucia Mendez", service: "General Consultation", duration: "20 min", status: "In progress", tone: "live" },
  { time: "11:00", name: "Jordan Rivera", service: "General Consultation", duration: "20 min", status: "In queue · 3rd", tone: "brand" },
  { time: "11:30", name: "Chen Wei", service: "Blood Pressure Check", duration: "15 min", status: "High no-show risk", tone: "warn" },
  { time: "12:00", name: "Fatima Al-Rashid", service: "Vaccination", duration: "10 min", status: "Confirmed", tone: "brand" },
  { time: "14:00", name: "David Kim", service: "General Consultation", duration: "20 min", status: "Confirmed", tone: "brand" },
  { time: "15:00", name: "Priya Sharma", service: "Follow-up", duration: "15 min", status: "Pending", tone: "neutral" },
]

function useLiveData<T>(key: string, fallback: T, fetcher: () => Promise<T>): T {
  const [data, setData] = useState<T>(fallback)
  useEffect(() => {
    fetcher()
      .then(setData)
      .catch(() => {})
  }, [key])
  return data
}

export function useDashboardMetrics(): DashboardMetrics {
  return useLiveData("metrics", MOCK_METRICS, async () => {
    const analytics = await api.get<any>("/analytics")
    return {
      revenueToday: `$${((analytics.revenueCents ?? 0) / 100).toLocaleString()}`,
      avgWaitTime: "—",
      totalBookings: String(analytics.totalAppointments ?? 0),
      staffEfficiency: "—",
    }
  })
}

export function useQueueData(): QueueEntry[] {
  return useLiveData("queue", MOCK_QUEUE, async () => {
    const res = await api.get<any[]>("/queue")
    return (res ?? []).map((q: any) => ({
      id: `#${q.ticketNumber}`,
      name: q.customer?.name ?? "Unknown",
      service: q.service?.name ?? "—",
      branch: "—",
      wait: "—",
      status: q.status === "WAITING" ? "Waiting" : q.status === "CALLED" ? "Live" : q.status === "IN_SERVICE" ? "Serving" : q.status,
      tone: (q.status === "CALLED" ? "live" : q.status === "WAITING" ? "brand" : "neutral") as any,
    }))
  })
}

export function useBranchStats(): BranchStat[] {
  return useLiveData("branchStats", MOCK_BRANCHES, async () => {
    const branches = await api.get<any[]>("/branches")
    return (branches ?? []).map((b: any) => ({
      name: b.name,
      count: 0,
      wait: "—",
      status: "normal",
      color: "bg-brand-500",
    }))
  })
}

export function useStaffSchedule(): StaffScheduleItem[] {
  return MOCK_SCHEDULE
}

export interface StaffQueuePatient {
  id: number
  name: string
  service: string
  waited: string
  lane: "standard" | "priority" | "walk-in"
  serving: boolean
}

const MOCK_STAFF_QUEUE: StaffQueuePatient[] = [
  { id: 1, name: "Lucia Mendez", service: "General Consultation", waited: "0 min", lane: "standard", serving: true },
  { id: 2, name: "Jordan Rivera", service: "General Consultation", waited: "12 min", lane: "standard", serving: false },
  { id: 3, name: "Elena Vasquez", service: "Urgent Assessment", waited: "4 min", lane: "priority", serving: false },
  { id: 4, name: "Marcus Bell", service: "Blood Test Review", waited: "18 min", lane: "standard", serving: false },
  { id: 5, name: "Priya Sharma", service: "Walk-in Enquiry", waited: "7 min", lane: "walk-in", serving: false },
  { id: 6, name: "Tom Keller", service: "Prescription Renewal", waited: "22 min", lane: "walk-in", serving: false },
]

export function useStaffQueueData(): StaffQueuePatient[] {
  return useLiveData("staffQueue", MOCK_STAFF_QUEUE, async () => {
    const res = await api.get<any[]>("/queue?active=true")
    return (res ?? []).map((q: any, i: number) => ({
      id: q.ticketNumber ?? i + 1,
      name: q.customer?.name ?? "Unknown",
      service: q.service?.name ?? "—",
      waited: "—",
      lane: (q.priority ? "priority" : q.type === "WALK_IN" ? "walk-in" : "standard") as "standard" | "priority" | "walk-in",
      serving: q.status === "CALLED" || q.status === "IN_SERVICE",
    }))
  })
}

export interface ServiceItem {
  name: string
  wait: string
}

const MOCK_SERVICES: ServiceItem[] = [
  { name: "General Consultation", wait: "~25 min" },
  { name: "Blood Pressure Check", wait: "~10 min" },
  { name: "Prescription Renewal", wait: "~15 min" },
  { name: "Vaccination", wait: "~12 min" },
]

export function useServices(): ServiceItem[] {
  return useLiveData("services", MOCK_SERVICES, async () => {
    const res = await api.get<any[]>("/services")
    return (res ?? []).map((s: any) => ({
      name: s.name,
      wait: `~${s.durationMinutes ?? 15} min`,
    }))
  })
}

export interface NotificationItem {
  id: string
  icon: string
  tone: string
  title: string
  body: string
  time: string
  unread: boolean
}

const MOCK_ALERTS: NotificationItem[] = [
  { id: "1", icon: "BellRing", tone: "bg-success-50 text-success-700", title: "You're 3rd in line", body: "General Consultation at City Health Clinic.", time: "2 min ago", unread: true },
  { id: "2", icon: "Clock", tone: "bg-warn-50 text-warn-700", title: "Slight delay", body: "Estimated start moved from 14:05 to 14:15.", time: "18 min ago", unread: true },
  { id: "3", icon: "Sparkles", tone: "bg-brand-50 text-brand-700", title: "Smart suggestion", body: "Tomorrow 10AM has shortest wait.", time: "1 h ago", unread: false },
  { id: "4", icon: "CalendarCheck2", tone: "bg-brand-50 text-brand-700", title: "Booking confirmed", body: "Physio Follow-up today at 17:00.", time: "3 h ago", unread: false },
]

export function useAlerts(): NotificationItem[] {
  return useLiveData("alerts", MOCK_ALERTS, async () => {
    const res = await api.get<any[]>("/notifications")
    return (res ?? []).map((n: any) => ({
      id: n.id,
      icon: n.type === "QUEUE_CALLED" ? "BellRing" : n.type === "QUEUE_UPDATE" ? "Clock" : "CalendarCheck2",
      tone: n.type === "QUEUE_CALLED" ? "bg-success-50 text-success-700" : "bg-brand-50 text-brand-700",
      title: n.title,
      body: n.body,
      time: n.createdAt ? new Date(n.createdAt).toLocaleTimeString() : "—",
      unread: !n.readAt,
    }))
  })
}

export interface UserProfile {
  name: string
  email: string
  initials: string
  points: number
  tier: string
}

const MOCK_PROFILE: UserProfile = {
  name: "Jordan Rivera",
  email: "jordan.rivera@email.com",
  initials: "JR",
  points: 320,
  tier: "Gold",
}

export function useUserProfile(): UserProfile {
  return useLiveData("profile", MOCK_PROFILE, async () => {
    const me = await api.auth.me()
    return {
      name: me.name ?? "User",
      email: me.email ?? "",
      initials: (me.name ?? "U").split(" ").map((s: string) => s[0]).join("").toUpperCase().slice(0, 2),
      points: 320,
      tier: "Gold",
    }
  })
}

export interface QueuePosition {
  position: number
  total: number
  estimatedStart: string
}

const MOCK_QUEUE_POSITION: QueuePosition = {
  position: 3,
  total: 9,
  estimatedStart: "14:15",
}

export function useQueuePosition(): QueuePosition {
  return useLiveData("queuePosition", MOCK_QUEUE_POSITION, async () => {
    const res = await api.get<any[]>("/queue?active=true")
    const entries = res ?? []
    const myEntry = entries.find((e: any) => e.status === "WAITING" || e.status === "CALLED")
    return {
      position: myEntry?.position ?? 3,
      total: entries.length || 9,
      estimatedStart: "—",
    }
  })
}

export interface HourlyRisk {
  hour: string
  risk: number
  color: string
}

const MOCK_HOURLY_RISK: HourlyRisk[] = [
  { hour: "8AM", risk: 30, color: "bg-brand-100" },
  { hour: "9AM", risk: 45, color: "bg-brand-200" },
  { hour: "10AM", risk: 60, color: "bg-brand-300" },
  { hour: "11AM", risk: 90, color: "bg-danger-400" },
  { hour: "12PM", risk: 55, color: "bg-brand-300" },
  { hour: "1PM", risk: 35, color: "bg-brand-200" },
  { hour: "2PM", risk: 25, color: "bg-brand-100" },
]

export function useNoShowRisk(): HourlyRisk[] {
  return MOCK_HOURLY_RISK
}

export interface BranchCard {
  name: string
  wait: string
  tone: "success" | "warn"
  distance: string
  recommended: boolean
}

const MOCK_BRANCH_CARDS: BranchCard[] = [
  { name: "City Health Clinic", wait: "5 min wait", tone: "success", distance: "1.2 miles away • 123 Main St", recommended: true },
  { name: "First National Bank", wait: "15 min wait", tone: "warn", distance: "2.5 miles away • 456 Oak Ave", recommended: false },
  { name: "Northside Wellness Spa", wait: "25 min wait", tone: "warn", distance: "3.8 miles away • 789 Pine Rd", recommended: false },
]

export function useBranchesForBooking(): BranchCard[] {
  return useLiveData("branchesBooking", MOCK_BRANCH_CARDS, async () => {
    const res = await api.get<any[]>("/branches")
    return (res ?? []).map((b: any) => ({
      name: b.name,
      wait: "—",
      tone: "warn" as const,
      distance: b.address ?? "",
      recommended: false,
    }))
  })
}
