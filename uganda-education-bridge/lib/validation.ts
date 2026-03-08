/**
 * Data validation utilities for Uganda Education Bridge
 */

export interface ValidationError {
  field: string
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationError[]
}

// Validators
export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  phone: (phone: string): boolean => {
    const phoneRegex = /^(\+?256|0)[0-9]{9}$/
    return phoneRegex.test(phone)
  },

  url: (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  },

  date: (date: string | Date): boolean => {
    const parsedDate = new Date(date)
    return !isNaN(parsedDate.getTime())
  },

  futureDate: (date: string | Date): boolean => {
    const parsedDate = new Date(date)
    return parsedDate > new Date()
  },

  minLength: (str: string, min: number): boolean => {
    return str.length >= min
  },

  maxLength: (str: string, max: number): boolean => {
    return str.length <= max
  },

  isNumber: (value: any): boolean => {
    return !isNaN(parseFloat(value)) && isFinite(value)
  },

  isPositive: (value: number): boolean => {
    return value > 0
  },

  range: (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max
  },
}

// School validation
export function validateSchool(school: any): ValidationResult {
  const errors: ValidationError[] = []

  if (!school.name || !validators.minLength(school.name, 2)) {
    errors.push({ field: "name", message: "School name must be at least 2 characters" })
  }

  if (!school.district) {
    errors.push({ field: "district", message: "District is required" })
  }

  if (!school.region) {
    errors.push({ field: "region", message: "Region is required" })
  }

  if (!["primary", "secondary", "university"].includes(school.category)) {
    errors.push({
      field: "category",
      message: "Category must be primary, secondary, or university",
    })
  }

  if (!school.phone || !validators.phone(school.phone)) {
    errors.push({
      field: "phone",
      message: "Valid Ugandan phone number required",
    })
  }

  if (!school.email || !validators.email(school.email)) {
    errors.push({ field: "email", message: "Valid email required" })
  }

  if (school.website && !validators.url(school.website)) {
    errors.push({ field: "website", message: "Valid URL required" })
  }

  if (school.rating && !validators.range(school.rating, 0, 5)) {
    errors.push({
      field: "rating",
      message: "Rating must be between 0 and 5",
    })
  }

  if (school.students_count && !validators.isPositive(school.students_count)) {
    errors.push({
      field: "students_count",
      message: "Student count must be positive",
    })
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

// Bursary validation
export function validateBursary(bursary: any): ValidationResult {
  const errors: ValidationError[] = []

  if (!bursary.title || !validators.minLength(bursary.title, 3)) {
    errors.push({
      field: "title",
      message: "Bursary title must be at least 3 characters",
    })
  }

  if (!validators.isPositive(bursary.amount)) {
    errors.push({
      field: "amount",
      message: "Amount must be positive",
    })
  }

  if (!bursary.deadline || !validators.futureDate(bursary.deadline)) {
    errors.push({
      field: "deadline",
      message: "Deadline must be a future date",
    })
  }

  if (!bursary.description || !validators.minLength(bursary.description, 10)) {
    errors.push({
      field: "description",
      message: "Description must be at least 10 characters",
    })
  }

  if (!bursary.eligibility) {
    errors.push({ field: "eligibility", message: "Eligibility criteria required" })
  }

  if (!bursary.organization || !validators.minLength(bursary.organization, 2)) {
    errors.push({
      field: "organization",
      message: "Organization name required",
    })
  }

  if (!bursary.contact_email || !validators.email(bursary.contact_email)) {
    errors.push({
      field: "contact_email",
      message: "Valid contact email required",
    })
  }

  if (!["open", "closed", "suspended"].includes(bursary.status)) {
    errors.push({
      field: "status",
      message: "Status must be open, closed, or suspended",
    })
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

// Job validation
export function validateJob(job: any): ValidationResult {
  const errors: ValidationError[] = []

  if (!job.title || !validators.minLength(job.title, 3)) {
    errors.push({
      field: "title",
      message: "Job title must be at least 3 characters",
    })
  }

  if (!job.company || !validators.minLength(job.company, 2)) {
    errors.push({
      field: "company",
      message: "Company name required",
    })
  }

  if (!job.description || !validators.minLength(job.description, 10)) {
    errors.push({
      field: "description",
      message: "Description must be at least 10 characters",
    })
  }

  if (!job.location) {
    errors.push({ field: "location", message: "Location required" })
  }

  if (!["full-time", "part-time", "contract"].includes(job.job_type)) {
    errors.push({
      field: "job_type",
      message: "Job type must be full-time, part-time, or contract",
    })
  }

  if (!job.deadline || !validators.futureDate(job.deadline)) {
    errors.push({
      field: "deadline",
      message: "Deadline must be a future date",
    })
  }

  if (
    job.salary_min &&
    job.salary_max &&
    job.salary_min > job.salary_max
  ) {
    errors.push({
      field: "salary_max",
      message: "Maximum salary must be greater than minimum",
    })
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

// Activity validation
export function validateActivity(activity: any): ValidationResult {
  const errors: ValidationError[] = []

  if (!activity.title || !validators.minLength(activity.title, 3)) {
    errors.push({
      field: "title",
      message: "Activity title must be at least 3 characters",
    })
  }

  if (!activity.description || !validators.minLength(activity.description, 10)) {
    errors.push({
      field: "description",
      message: "Description must be at least 10 characters",
    })
  }

  if (!activity.date || !validators.futureDate(activity.date)) {
    errors.push({
      field: "date",
      message: "Date must be in the future",
    })
  }

  if (!activity.location) {
    errors.push({ field: "location", message: "Location required" })
  }

  if (!activity.category) {
    errors.push({ field: "category", message: "Category required" })
  }

  if (!activity.organizer) {
    errors.push({ field: "organizer", message: "Organizer required" })
  }

  if (
    activity.capacity &&
    activity.registered_count &&
    activity.registered_count > activity.capacity
  ) {
    errors.push({
      field: "registered_count",
      message: "Registered count cannot exceed capacity",
    })
  }

  if (!["upcoming", "ongoing", "completed", "cancelled"].includes(activity.status)) {
    errors.push({
      field: "status",
      message: "Invalid status",
    })
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
