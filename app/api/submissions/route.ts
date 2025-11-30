import { NextRequest, NextResponse } from 'next/server'
import pool from '../../../lib/db'
import { verifyAdminToken } from '../../../lib/jwt'

const requireAdminAuth = (request: NextRequest) => {
  const header = request.headers.get('authorization')
  if (!header || !header.startsWith("Bearer ")) {
    console.warn('❌ Admin auth failed: No authorization header')
    return false
  }

  const token = header.substring(7)
  return verifyAdminToken(token)
}

// Rate limiting store
const requestCounts = new Map()
const RATE_LIMIT_WINDOW = 60000
const RATE_LIMIT_MAX_REQUESTS = 30

function checkRateLimit(identifier: string): boolean {
  const now = Date.now()
  const windowStart = now - RATE_LIMIT_WINDOW
  
  // Clean old entries
  requestCounts.forEach((timestamp, key) => {
    if (timestamp < windowStart) {
      requestCounts.delete(key)
    }
  })
  
  const requestCount = Array.from(requestCounts.entries()).filter(
    ([key, timestamp]) => key.startsWith(identifier) && timestamp > windowStart
  ).length
  
  if (requestCount >= RATE_LIMIT_MAX_REQUESTS) {
    return false
  }
  
  requestCounts.set(`${identifier}-${now}`, now)
  return true
}

// Helper function to get error message
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export async function GET(request: NextRequest) {
  const clientIP = request.headers.get('x-forwarded-for') || 'unknown'
  
  // Rate limiting
  if (!checkRateLimit(`admin-${clientIP}`)) {
    return NextResponse.json({ 
      success: false, 
      message: "Rate limit exceeded. Please try again later." 
    }, { status: 429 })
  }
  
  if (!requireAdminAuth(request)) {
    return NextResponse.json({ 
      success: false, 
      message: "Admin authentication required" 
    }, { 
      status: 401,
      headers: {
        'WWW-Authenticate': 'Bearer realm="MarketBloom Admin"'
      }
    })
  }

  try {
    // Get query parameters for filtering
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = (page - 1) * limit
    
    // Build query dynamically based on filters
    let query = `
      SELECT id, name, business, service, phone, message, timestamp, status
      FROM submissions
    `
    let countQuery = `SELECT COUNT(*) FROM submissions`
    const queryParams: any[] = []
    
    // Add status filter if provided
    if (status && ['new', 'contacted', 'archived'].includes(status)) {
      query += ` WHERE status = $1`
      countQuery += ` WHERE status = $1`
      queryParams.push(status)
    }
    
    // Add ordering and pagination
    query += ` ORDER BY timestamp DESC LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`
    queryParams.push(limit, offset)
    
    // Execute both queries in parallel
    const [result, countResult] = await Promise.all([
      pool.query(query, queryParams),
      pool.query(countQuery, status ? [status] : [])
    ])
    
    const totalCount = parseInt(countResult.rows[0].count)
    const totalPages = Math.ceil(totalCount / limit)
    
    return NextResponse.json({ 
      success: true, 
      data: result.rows,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      filters: {
        status: status || 'all'
      }
    }, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'X-Total-Count': totalCount.toString()
      }
    })
    
  } catch (err: unknown) {
    const errorMessage = getErrorMessage(err)
    console.error("❌ Submissions Error:", errorMessage)
    
    // More specific error messages
    let userMessage = "Database error"
    if (errorMessage.includes('connection')) {
      userMessage = "Database connection failed"
    } else if (errorMessage.includes('timeout')) {
      userMessage = "Database query timeout"
    }
    
    return NextResponse.json({ 
      success: false, 
      message: userMessage,
      error: process.env.NODE_ENV === 'development' ? errorMessage : undefined
    }, { status: 500 })
  }
}