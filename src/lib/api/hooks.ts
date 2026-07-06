"use client"

import { useState, useEffect, useCallback } from "react"
import { api } from "./client"

type UseApiResult<T> = {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useApi<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = []
): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetcher()
      setData(result)
    } catch (err: any) {
      setError(err.message ?? "Failed to fetch")
    } finally {
      setLoading(false)
    }
  }, deps)

  useEffect(() => {
    fetch()
  }, [fetch])

  return { data, loading, error, refetch: fetch }
}

export function useApiData<T>(initial: T, fetcher: () => Promise<T>, deps: unknown[] = []) {
  const { data, loading, error, refetch } = useApi(fetcher, deps)
  return { data: data ?? initial, loading, error, refetch }
}

export function useBranches(orgId?: string) {
  return useApiData([], () => api.branches.list(orgId))
}

export function useUsers(role?: string) {
  return useApiData([], () => api.users.list(role))
}

export function useServices(branchId?: string) {
  return useApiData([], () => api.services.list(branchId))
}

export function useAppointments(params?: Record<string, string>) {
  return useApiData({ appointments: [], meta: { page: 1, limit: 20, total: 0, totalPages: 0 } }, () =>
    api.appointments.list(params)
  )
}

export function useActiveQueue(branchId: string) {
  return useApiData(
    { entries: [], stats: { waiting: 0, inService: 0, completedToday: 0 } },
    () => api.queue.active(branchId),
    [branchId]
  )
}

export function useNotifications() {
  return useApiData([], () => api.get("/notifications"))
}

export function useAnalytics() {
  return useApiData({}, () => api.get("/analytics"))
}

export function useCurrentUser() {
  return useApi<{ id: string; email: string; name: string; role: string; organizationId: string } | null>(
    async () => {
      try {
        return await api.auth.me()
      } catch {
        return null
      }
    },
    []
  )
}

export function useQueueMetrics(branchId: string) {
  return useApiData(
    { activeQueue: 0, todayAppointments: 0, todayCompleted: 0, weekAppointments: 0, avgRating: 0, popularServices: [] },
    () => api.get(`/stats/branch/${branchId}`),
    [branchId]
  )
}
