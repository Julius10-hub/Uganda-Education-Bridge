/**
 * Job service using the API
 */

import { jobsApi } from "@/services/api"

export async function getAllJobs() {
  try {
    const result = await jobsApi.getAll()
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch jobs')
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return []
  }
}

export async function getJob(id: string) {
  try {
    const result = await jobsApi.getById(id)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to fetch job')
  } catch (error) {
    console.error("Error fetching job:", error)
    throw error
  }
}

export async function createNewJob(jobData: any) {
  try {
    const result = await jobsApi.create(jobData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to create job')
  } catch (error) {
    console.error("Error creating job:", error)
    throw error
  }
}

export async function updateExistingJob(id: string, jobData: any) {
  try {
    const result = await jobsApi.update(id, jobData)
    if (result.success && result.data) {
      return result.data
    }
    throw new Error(result.error || 'Failed to update job')
  } catch (error) {
    console.error("Error updating job:", error)
    throw error
  }
}

export async function deleteExistingJob(id: string) {
  try {
    await jobsApi.delete(id)
  } catch (error) {
    console.error("Error deleting job:", error)
    throw error
  }
}

export async function searchJobs(query: string) {
  try {
    const jobs = await getAllJobs()
    return jobs.filter(
      (job: any) =>
        job.title?.toLowerCase().includes(query.toLowerCase()) ||
        job.company?.toLowerCase().includes(query.toLowerCase()) ||
        job.location?.toLowerCase().includes(query.toLowerCase())
    )
  } catch (error) {
    console.error("Error searching jobs:", error)
    throw error
  }
}

export async function getActiveJobs() {
  try {
    const jobs = await getAllJobs()
    return jobs.filter(
      (j: any) => j.status === "active" && new Date(j.deadline) > new Date()
    )
  } catch (error) {
    console.error("Error fetching active jobs:", error)
    throw error
  }
}

export async function filterJobs(filters: { jobType?: string; location?: string }) {
  try {
    const jobs = await getAllJobs()
    return jobs.filter((job: any) => {
      if (filters.jobType && job.job_type !== filters.jobType) return false
      if (filters.location && job.location !== filters.location) return false
      return true
    })
  } catch (error) {
    console.error("Error filtering jobs:", error)
    throw error
  }
}

// Legacy interface for backward compatibility
export interface Job {
  id?: string
  title: string
  organization: string
  location: string
  salary?: string
  deadline: string
  description?: string
}

// Legacy service object for backward compatibility
export const jobService = {
  getAll: getAllJobs,
  getById: getJob,
}
