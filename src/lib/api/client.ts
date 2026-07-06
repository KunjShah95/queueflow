const API_BASE = "/api/v1"

interface ApiOptions {
  method?: string
  body?: unknown
  headers?: Record<string, string>
}

async function request<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    credentials: "include",
  })

  const json = await res.json()

  if (!res.ok) {
    throw new ApiError(
      json.error?.message ?? "An error occurred",
      json.error?.code ?? "UNKNOWN",
      res.status
    )
  }

  return json.data
}

export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "PATCH", body }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),

  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: any }>("/auth/login", {
        method: "POST",
        body: { email, password },
      }),
    register: (data: { email: string; password: string; name: string }) =>
      request<{ token: string; user: any }>("/auth/register", {
        method: "POST",
        body: data,
      }),
    me: () => request<any>("/auth/me"),
    logout: () => request<any>("/auth/logout", { method: "POST" }),
  },

  organizations: {
    list: () => request<any[]>("/organizations"),
    get: (id: string) => request<any>(`/organizations/${id}`),
    create: (data: any) =>
      request<any>("/organizations", { method: "POST", body: data }),
    update: (id: string, data: any) =>
      request<any>(`/organizations/${id}`, { method: "PATCH", body: data }),
  },

  branches: {
    list: (orgId?: string) => {
      const params = orgId ? `?organizationId=${orgId}` : ""
      return request<any[]>(`/branches${params}`)
    },
    get: (id: string) => request<any>(`/branches/${id}`),
    create: (data: any) =>
      request<any>("/branches", { method: "POST", body: data }),
  },

  users: {
    list: (role?: string) => {
      const params = role ? `?role=${role}` : ""
      return request<any[]>(`/users${params}`)
    },
    get: (id: string) => request<any>(`/users/${id}`),
    create: (data: any) =>
      request<any>("/users", { method: "POST", body: data }),
    update: (id: string, data: any) =>
      request<any>(`/users/${id}`, { method: "PATCH", body: data }),
  },

  services: {
    list: (branchId?: string, category?: string) => {
      const params = new URLSearchParams()
      if (branchId) params.set("branchId", branchId)
      if (category) params.set("category", category)
      return request<any[]>(`/services?${params}`)
    },
    get: (id: string) => request<any>(`/services/${id}`),
    create: (data: any) =>
      request<any>("/services", { method: "POST", body: data }),
  },

  appointments: {
    list: (params?: Record<string, string>) => {
      const qs = params ? `?${new URLSearchParams(params)}` : ""
      return request<any>(`/appointments${qs}`)
    },
    get: (id: string) => request<any>(`/appointments/${id}`),
    create: (data: any) =>
      request<any>("/appointments", { method: "POST", body: data }),
    update: (id: string, data: any) =>
      request<any>(`/appointments/${id}`, { method: "PATCH", body: data }),
    cancel: (id: string, reason?: string) => {
      const params = reason ? `?reason=${encodeURIComponent(reason)}` : ""
      return request<any>(`/appointments/${id}${params}`, {
        method: "DELETE",
      })
    },
  },

  queue: {
    list: (branchId?: string) => {
      const params = branchId ? `?branchId=${branchId}` : ""
      return request<any>(`/queue${params}`)
    },
    active: (branchId: string) =>
      request<any>(`/queue?active=true&branchId=${branchId}`),
    get: (id: string) => request<any>(`/queue/${id}`),
    join: (data: { branchId: string; serviceId?: string; partySize?: number }) =>
      request<any>("/queue", { method: "POST", body: data }),
    update: (id: string, data: any) =>
      request<any>(`/queue/${id}`, { method: "PATCH", body: data }),
  },
}
