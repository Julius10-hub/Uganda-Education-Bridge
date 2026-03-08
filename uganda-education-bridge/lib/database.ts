/**
 * Database operations using PHP API
 * This file provides wrapper functions for database operations
 * All operations now go through the PHP backend API
 */

import { schoolsApi, bursariesApi } from "@/services/api"

// Schools
export async function getSchools() {
  const result = await schoolsApi.getAll()
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to fetch schools')
}

export async function getSchool(id: string) {
  const result = await schoolsApi.getById(id)
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to fetch school')
}

export async function createSchool(school: unknown) {
  const result = await schoolsApi.create(school as Record<string, unknown>)
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to create school')
}

export async function updateSchool(id: string, updates: unknown) {
  const result = await schoolsApi.update(id, updates as Record<string, unknown>)
  if (result.success) {
    return result.data
  }
  throw new Error(result.error || 'Failed to update school')
}

export async function deleteSchool(id: string) {
  const result = await schoolsApi.delete(id)
  if (!result.success) {
    throw new Error(result.error || 'Failed to delete school')
  }
}

// Bursaries
export async function getBursaries() {
  const result = await bursariesApi.getAll()
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to fetch bursaries')
}

export async function getBursary(id: string) {
  const result = await bursariesApi.getById(id)
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to fetch bursary')
}

export async function createBursary(bursary: unknown) {
  const result = await bursariesApi.create(bursary as Record<string, unknown>)
  if (result.success && result.data) {
    return result.data
  }
  throw new Error(result.error || 'Failed to create bursary')
}

export async function updateBursary(id: string, updates: unknown) {
  const result = await bursariesApi.update(id, updates as Record<string, unknown>)
  if (result.success) {
    return result.data
  }
  throw new Error(result.error || 'Failed to update bursary')
}

export async function deleteBursary(id: string) {
  const result = await bursariesApi.delete(id)
  if (!result.success) {
    throw new Error(result.error || 'Failed to delete bursary')
  }
}

// Users - placeholder functions (would need users API)
export async function getUsers() {
  // Return empty array as placeholder
  return []
}

export async function getUser(_id: string) {
  return null
}

export async function getUserByEmail(_email: string) {
  return null
}

export async function createUser(_user: unknown) {
  throw new Error('User creation not implemented')
}

export async function updateUser(id: string, _updates: unknown) {
  throw new Error(`User update not implemented for ${id}`)
}

export async function deleteUser(id: string) {
  throw new Error(`User deletion not implemented for ${id}`)
}

// Real-time subscriptions - placeholder
export function subscribeToSchools(callback: (payload: unknown) => void) {
  // Placeholder - real-time not implemented in PHP backend
  console.log('Real-time subscriptions not available in PHP backend')
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  return () => {}
}

export function subscribeToBursaries(callback: (payload: unknown) => void) {
  // Placeholder - real-time not implemented in PHP backend
  console.log('Real-time subscriptions not available in PHP backend')
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  return () => {}
}
