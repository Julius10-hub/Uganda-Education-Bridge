import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const PHP_API_URL = process.env.PHP_API_URL || 'http://localhost:8000/api'

async function callPHP(endpoint: string, method: string, body?: object) {
  const response = await fetch(`${PHP_API_URL}/papers/index.php${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Failed to call PHP API' }))
    throw new Error(error.error || 'PHP API error')
  }
  
  return response.json()
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')
    const level = searchParams.get('level')
    const subject = searchParams.get('subject')
    const year = searchParams.get('year')
    
    let endpoint = ''
    const params = new URLSearchParams()
    
    if (id) params.append('id', id)
    if (level) params.append('level', level)
    if (subject) params.append('subject', subject)
    if (year) params.append('year', year)
    
    if (params.toString()) endpoint = '?' + params.toString()
    
    const data = await callPHP(endpoint, 'GET')
    
    return NextResponse.json(data)
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    console.error('[DEBUG] Papers API error:', msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = await callPHP('', 'POST', body)
    return NextResponse.json(data, { status: 201 })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }
    
    const body = await request.json()
    const data = await callPHP(`?id=${id}`, 'PUT', body)
    return NextResponse.json(data)
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }
    
    const data = await callPHP(`?id=${id}`, 'DELETE')
    return NextResponse.json(data)
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

