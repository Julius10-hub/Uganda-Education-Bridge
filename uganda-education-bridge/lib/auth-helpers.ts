/**
 * Authentication helpers using PHP API
 */

import { authApi } from "@/services/api"
import { cookies } from "next/headers"

const AUTH_COOKIE_NAME = "php_auth_token"

export async function getSession() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value
    
    if (!token) return null
    
    // Decode the token (simple base64 encoding)
    const decoded = atob(token)
    const [userId, timestamp] = decoded.split(':')
    
    return {
      user: { id: userId },
      timestamp
    }
  } catch (error) {
    return null
  }
}

export async function getCurrentUser() {
  const session = await getSession()
  if (!session) return null

  // In a more complete implementation, we would fetch user details from API
  // For now, return the session data
  return {
    id: session.user.id,
    role: 'admin' // Default role
  }
}

export async function isAdmin() {
  const user = await getCurrentUser()
  return user?.role === "admin"
}

export async function isAuthenticated() {
  const session = await getSession()
  return !!session
}

export async function signIn(email: string, password: string) {
  const result = await authApi.login(email, password)
  
  if (result.success && result.data) {
    // Set auth cookie
    const cookieStore = await cookies()
    cookieStore.set(AUTH_COOKIE_NAME, result.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 // 24 hours
    })
    
    return result.data.user
  }
  
  throw new Error(result.error || 'Login failed')
}

export async function signOut() {
  try {
    await authApi.logout()
  } catch (error) {
    // Ignore logout errors
  }
  
  // Clear auth cookie
  const cookieStore = await cookies()
  cookieStore.delete(AUTH_COOKIE_NAME)
}

export async function getAuthToken() {
  const cookieStore = await cookies()
  return cookieStore.get(AUTH_COOKIE_NAME)?.value
}

export async function register(email: string, password: string, name?: string) {
  const result = await authApi.register(email, password)
  
  if (result.success && result.data) {
    return result.data.user
  }
  
  throw new Error(result.error || 'Registration failed')
}
