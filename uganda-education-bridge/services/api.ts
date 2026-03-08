// Unified API service that uses PHP backend
// Change this to your PHP server URL
const API_BASE = process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'

export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        error: data.error || 'An error occurred',
        success: false,
      }
    }

    return {
      data,
      success: true,
    }
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error)
    return {
      error: error instanceof Error ? error.message : 'Network error',
      success: false,
    }
  }
}

// Schools API
export const schoolsApi = {
  getAll: () => fetchApi<any[]>('/schools'),
  getById: (id: string) => fetchApi<any>(`/schools?id=${id}`),
  create: (data: any) => fetchApi<any>('/schools', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi<any>(`/schools?id=${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi<void>(`/schools?id=${id}`, { method: 'DELETE' }),
}

// Bursaries API
export const bursariesApi = {
  getAll: () => fetchApi<any[]>('/bursaries'),
  getById: (id: string) => fetchApi<any>(`/bursaries?id=${id}`),
  create: (data: any) => fetchApi<any>('/bursaries', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi<any>(`/bursaries?id=${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi<void>(`/bursaries?id=${id}`, { method: 'DELETE' }),
}

// Jobs API
export const jobsApi = {
  getAll: () => fetchApi<any[]>('/jobs'),
  getById: (id: string) => fetchApi<any>(`/jobs?id=${id}`),
  create: (data: any) => fetchApi<any>('/jobs', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi<any>(`/jobs?id=${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi<void>(`/jobs?id=${id}`, { method: 'DELETE' }),
}

// Activities API
export const activitiesApi = {
  getAll: () => fetchApi<any[]>('/activities'),
  getById: (id: string) => fetchApi<any>(`/activities?id=${id}`),
  create: (data: any) => fetchApi<any>('/activities', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi<any>(`/activities?id=${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi<void>(`/activities?id=${id}`, { method: 'DELETE' }),
}

// Auth API
export const authApi = {
  login: (email: string, password: string) => 
    fetchApi<any>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email: string, password: string) => 
    fetchApi<any>('/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => fetchApi<void>('/auth/logout', { method: 'POST' }),
}

export default fetchApi

