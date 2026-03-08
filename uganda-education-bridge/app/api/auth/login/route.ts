import { NextRequest, NextResponse } from 'next/server'

// Demo users - in production, use a database
const DEMO_USERS = [
  { email: 'admin@ueb.ug', password: 'admin123', role: 'admin', name: 'Admin User' },
  { email: 'user@ueb.ug', password: 'user123', role: 'user', name: 'Regular User' },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Check demo credentials
    const user = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Create a demo token (in production, use JWT)
    const demoToken = Buffer.from(JSON.stringify({
      email: user.email,
      role: user.role,
      name: user.name,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
    })).toString('base64')

    const response = NextResponse.json(
      {
        success: true,
        user: {
          email: user.email,
          role: user.role,
          name: user.name,
        },
      },
      { status: 200 }
    )

    // Set auth token in cookie
    response.cookies.set('sb-access-token', demoToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
