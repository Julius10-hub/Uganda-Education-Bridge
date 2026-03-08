'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Use PHP backend API
      const response = await fetch(`${process.env.NEXT_PUBLIC_PHP_API_URL || 'http://localhost:8000'}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        // Store the token in localStorage
        if (data.token) {
          localStorage.setItem('auth_token', data.token)
          localStorage.setItem('user', JSON.stringify(data.user))
        }
        router.push('/admin')
      } else {
        // Fallback for demo: allow login with mock credentials if PHP backend is not available
        if (username === 'admin@ueb.ug' && password === 'admin123') {
          // Set a demo token for demo purposes
          localStorage.setItem('auth_token', 'demo-token')
          localStorage.setItem('user', JSON.stringify({ email: username, role: 'admin' }))
          router.push('/admin')
        } else {
          setError(data.error || 'Invalid credentials')
        }
      }
    } catch (err) {
      // For demo purposes, allow login with mock credentials if API fails
      if (username === 'admin@ueb.ug' && password === 'admin123') {
        localStorage.setItem('auth_token', 'demo-token')
        localStorage.setItem('user', JSON.stringify({ email: username, role: 'admin' }))
        router.push('/admin')
      } else {
        setError('Unable to connect to server. Try admin@ueb.ug / admin123 for demo.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎓</div>
          <h1 className="text-3xl font-bold text-primary">UEB Admin</h1>
          <p className="text-gray-500 mt-2">Uganda Education Bridge</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none transition-colors"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            <strong>Demo Credentials:</strong><br />
            Email: admin@ugandaeducationbridge.ug<br />
            Password: admin123
          </p>
        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <a href="/" className="text-secondary hover:underline text-sm">
            ← Back to Home
          </a>
        </div>

        {/* Register Link */}
        <div className="mt-4 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <a href="/admin/register" className="text-primary hover:underline font-semibold">
              Register Here
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

