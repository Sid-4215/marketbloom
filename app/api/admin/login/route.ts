import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const requireApiKey = (request: NextRequest) => {
  const key = request.headers.get('x-api-key') || new URL(request.url).searchParams.get('apiKey')
  return key === process.env.API_KEY
}

export async function POST(request: NextRequest) {
  if (!requireApiKey(request)) {
    return NextResponse.json({ success: false, message: "Invalid API key" }, { status: 403 })
  }

  try {
    const { password } = await request.json()

    if (!password) {
      return NextResponse.json({ success: false, message: "Password required" }, { status: 400 })
    }

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ success: false, message: "Invalid password" }, { status: 401 })
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        admin: true, 
        timestamp: Date.now() 
      },
      process.env.JWT_SECRET || 'marketbloom_jwt_secret_2025',
      { expiresIn: '24h' }
    )
    
    return NextResponse.json({
      success: true,
      token: token
    })
  } catch (err) {
    console.error("❌ Admin Login Error:", err)
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 })
  }
}