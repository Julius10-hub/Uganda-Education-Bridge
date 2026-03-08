/**
 * School service using the API
 */

import { schoolsApi } from "./api"
import { validateSchool } from "@/lib/validation"

export async function getAllSchools() {
  try {
    const result = await schoolsApi.getAll()
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch schools')
  } catch (error) {
    console.error("Error fetching schools:", error)
    return []
  }
}

export async function getSchool(id: string) {
  try {
    const result = await schoolsApi.getById(id)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch school')
  } catch (error) {
    console.error("Error fetching school:", error)
    throw error
  }
}

export async function createNewSchool(schoolData: any) {
  try {
    // Validate input
    const validation = validateSchool(schoolData)
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(", "))
    }

    const result = await schoolsApi.create(schoolData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to create school')
  } catch (error) {
    console.error("Error creating school:", error)
    throw error
  }
}

export async function updateExistingSchool(id: string, schoolData: any) {
  try {
    const validation = validateSchool(schoolData)
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(", "))
    }

    const result = await schoolsApi.update(id, schoolData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to update school')
  } catch (error) {
    console.error("Error updating school:", error)
    throw error
  }
}

export async function deleteExistingSchool(id: string) {
  try {
    const result = await schoolsApi.delete(id)
    if (result.success) {
      return true
    }
    throw new Error(result.error || 'Failed to delete school')
  } catch (error) {
    console.error("Error deleting school:", error)
    throw error
  }
}

export async function searchSchools(query: string) {
  try {
    const schools = await getAllSchools()
    return schools.filter(
      (school: any) =>
        school.name?.toLowerCase().includes(query.toLowerCase()) ||
        school.district?.toLowerCase().includes(query.toLowerCase())
    )
  } catch (error) {
    console.error("Error searching schools:", error)
    throw error
  }
}

export async function filterSchools(filters: { category?: string; district?: string }) {
  try {
    const schools = await getAllSchools()
    return schools.filter((school: any) => {
      if (filters.category && school.category !== filters.category) return false
      if (filters.district && school.district !== filters.district) return false
      return true
    })
  } catch (error) {
    console.error("Error filtering schools:", error)
    throw error
  }
}

// Legacy interface for backward compatibility
export interface School {
  id?: string
  name: string
  category: string
  district: string
  rating: number
  image?: string
  description?: string
}

// Legacy service object for backward compatibility
export const schoolService = {
  getAll: getAllSchools,
  getById: async (id: string) => {
    try {
      const result = await schoolsApi.getById(id)
      if (result.success && result.data) {
        return result.data
      }
      return null
    } catch (error) {
      console.error('Error getting school:', error)
      return null
    }
  },
  create: async (school: School) => {
    try {
      const result = await schoolsApi.create(school)
      if (result.success && result.data) {
        return result.data
      }
      throw new Error(result.error || 'Failed to create school')
    } catch (error) {
      console.error('Error creating school:', error)
      throw error
    }
  },
  update: async (id: string, school: Partial<School>) => {
    try {
      const result = await schoolsApi.update(id, school)
      if (result.success && result.data) {
        return result.data
      }
      throw new Error(result.error || 'Failed to update school')
    } catch (error) {
      console.error('Error updating school:', error)
      throw error
    }
  },
  delete: async (id: string) => {
    try {
      await schoolsApi.delete(id)
    } catch (error) {
      console.error('Error deleting school:', error)
      throw error
    }
  },
}

// Mock data for demonstration
export const mockSchools: School[] = [
  {
    id: '1',
    name: 'Kampala High School',
    category: 'Secondary',
    district: 'Kampala',
    rating: 4.8,
    image: 'https://via.placeholder.com/400x300?text=Kampala+High',
    description: 'Premier secondary school in Uganda\'s capital city.',
  },
  {
    id: '2',
    name: 'St. Henry\'s College Kitovu',
    category: 'Secondary',
    district: 'Masaka',
    rating: 4.6,
    image: 'https://via.placeholder.com/400x300?text=St+Henry\'s',
    description: 'Renowned Catholic secondary school.',
  },
  {
    id: '3',
    name: 'Nairobi School Uganda',
    category: 'Primary',
    district: 'Entebbe',
    rating: 4.7,
    image: 'https://via.placeholder.com/400x300?text=Nairobi+School',
    description: 'Leading primary school in Central Uganda.',
  },
]

