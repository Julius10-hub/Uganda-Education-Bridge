/**
 * Bursary service using the API
 */

import { bursariesApi } from "@/services/api"

export async function getAllBursaries() {
  try {
    const result = await bursariesApi.getAll()
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch bursaries')
  } catch (error) {
    console.error("Error fetching bursaries:", error)
    return []
  }
}

export async function getBursary(id: string) {
  try {
    const result = await bursariesApi.getById(id)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch bursary')
  } catch (error) {
    console.error("Error fetching bursary:", error)
    throw error
  }
}

export async function createNewBursary(bursaryData: any) {
  try {
    const result = await bursariesApi.create(bursaryData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to create bursary')
  } catch (error) {
    console.error("Error creating bursary:", error)
    throw error
  }
}

export async function updateExistingBursary(id: string, bursaryData: any) {
  try {
    const result = await bursariesApi.update(id, bursaryData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to update bursary')
  } catch (error) {
    console.error("Error updating bursary:", error)
    throw error
  }
}

export async function deleteExistingBursary(id: string) {
  try {
    await bursariesApi.delete(id)
  } catch (error) {
    console.error("Error deleting bursary:", error)
    throw error
  }
}

export async function searchBursaries(query: string) {
  try {
    const bursaries = await getAllBursaries()
    return bursaries.filter(
      (bursary: any) =>
        bursary.title?.toLowerCase().includes(query.toLowerCase()) ||
        bursary.organization?.toLowerCase().includes(query.toLowerCase()) ||
        bursary.description?.toLowerCase().includes(query.toLowerCase())
    )
  } catch (error) {
    console.error("Error searching bursaries:", error)
    throw error
  }
}

export async function getOpenBursaries() {
  try {
    const bursaries = await getAllBursaries()
    return bursaries.filter(
      (b: any) => b.status === "open" && new Date(b.deadline) > new Date()
    )
  } catch (error) {
    console.error("Error fetching open bursaries:", error)
    throw error
  }
}

// Legacy interface for backward compatibility
export interface Bursary {
  id?: string
  title: string
  sponsor: string
  amount: string
  deadline: string
  level: string
  description?: string
}

// Legacy service object for backward compatibility
export const bursaryService = {
  getAll: getAllBursaries,
  getById: getBursary,
}
