/**
 * Error handling utilities and middleware
 */

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code?: string
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export class ValidationError extends ApiError {
  constructor(
    public errors: Array<{ field: string; message: string }>
  ) {
    super(400, "Validation failed", "VALIDATION_ERROR")
    this.name = "ValidationError"
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized") {
    super(401, message, "UNAUTHORIZED")
    this.name = "UnauthorizedError"
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden") {
    super(403, message, "FORBIDDEN")
    this.name = "ForbiddenError"
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string) {
    super(404, `${resource} not found`, "NOT_FOUND")
    this.name = "NotFoundError"
  }
}

export class ConflictError extends ApiError {
  constructor(message: string) {
    super(409, message, "CONFLICT")
    this.name = "ConflictError"
  }
}

export class InternalServerError extends ApiError {
  constructor(message = "Internal server error") {
    super(500, message, "INTERNAL_SERVER_ERROR")
    this.name = "InternalServerError"
  }
}

// Error handler for API routes
export function handleError(error: any) {
  console.error("Error:", error)

  if (error instanceof ApiError) {
    return {
      statusCode: error.statusCode,
      body: {
        error: error.message,
        code: error.code,
        ...(error instanceof ValidationError && { errors: error.errors }),
      },
    }
  }

  if (error.message?.includes("duplicate key")) {
    return {
      statusCode: 409,
      body: {
        error: "Resource already exists",
        code: "DUPLICATE_RESOURCE",
      },
    }
  }

  return {
    statusCode: 500,
    body: {
      error: error.message || "An unexpected error occurred",
      code: "INTERNAL_ERROR",
    },
  }
}

// Logger utility
export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${message}`, data || "")
  },
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${message}`, data || "")
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error || "")
  },
  debug: (message: string, data?: any) => {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[DEBUG] ${message}`, data || "")
    }
  },
}
