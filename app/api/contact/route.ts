import { NextRequest, NextResponse } from 'next/server'
import pool from '../../../lib/db'
import nodemailer from 'nodemailer'

// --------------------------------------------------
// ⚡ RATE LIMITING
// --------------------------------------------------
const contactRequests = new Map()
const LIMIT_WINDOW = 60 * 1000 // 1 minute
const LIMIT_MAX = 5 // 5 submissions per minute per IP

function checkRateLimit(ip: string) {
  const now = Date.now()
  const windowStart = now - LIMIT_WINDOW

  if (!contactRequests.has(ip)) {
    contactRequests.set(ip, [])
  }

  // keep only recent timestamps
  const timestamps = contactRequests
    .get(ip)
    .filter((t: number) => t > windowStart)

  if (timestamps.length >= LIMIT_MAX) {
    return false
  }

  timestamps.push(now)
  contactRequests.set(ip, timestamps)
  return true
}

// --------------------------------------------------
// 🔐 API KEY VALIDATION
// --------------------------------------------------
function requireApiKey(req: NextRequest) {
  const key = req.headers.get('x-api-key')
  return key === process.env.API_KEY
}

// --------------------------------------------------
// 📧 Email transporter
// --------------------------------------------------
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })

// --------------------------------------------------
// SEND EMAIL IN BACKGROUND (no delay to user)
// --------------------------------------------------
function sendEmailInBackground(data: any, submissionId: number) {
  const transporter = createTransporter()

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `New Lead: ${data.business}`,
    html: `
      <h2>New Lead Submitted</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Business:</strong> ${data.business}</p>
      <p><strong>Service:</strong> ${data.service}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Message:</strong> ${data.message || 'None'}</p>
      <p><strong>Submission ID:</strong> ${submissionId}</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata'
      })}</p>
    `
  }

  // Send asynchronously (no need to await)
  transporter.sendMail(mailOptions).then(
    (info) => console.log('📧 Email sent:', info.messageId),
    (err) => console.error('❌ Email failed:', err)
  )
}

// --------------------------------------------------
// 🟢 POST API HANDLER
// --------------------------------------------------
export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    'unknown'

  const start = Date.now()

  // 🔐 API key check
  if (!requireApiKey(request)) {
    return NextResponse.json(
      { success: false, message: 'Invalid API key' },
      { status: 403 }
    )
  }

  // ⚡ Rate limit
  if (!checkRateLimit(ip)) {
    console.warn('⛔ Rate Limited:', ip)
    return NextResponse.json(
      { success: false, message: 'Too many requests, please wait.' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()

    // Validation
    if (!body.name || !body.business || !body.service || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields'
        },
        { status: 400 }
      )
    }

    const clean = {
      name: body.name.trim(),
      business: body.business.trim(),
      service: body.service.trim(),
      phone: body.phone.replace(/\D/g, ''),
      message: (body.message || '').trim()
    }

    // Insert into DB
    const result = await pool.query(
      `INSERT INTO submissions (name, business, service, phone, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, timestamp`,
      [
        clean.name,
        clean.business,
        clean.service,
        clean.phone,
        clean.message
      ]
    )

    const submissionId = result.rows[0].id

    // 📧 Send email async (so user does NOT wait)
    sendEmailInBackground(clean, submissionId)

    const responseTime = Date.now() - start

    console.log(
      `✅ Lead saved (${submissionId}) from ${clean.business} - ${responseTime}ms`
    )

    // Fast response
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! We'll contact you soon.",
        submissionId
      },
      { status: 201 }
    )
  } catch (error: unknown) {
    console.error('❌ API Error:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Server error, try again later.'
      },
      { status: 500 }
    )
  }
}

// --------------------------------------------------
// OPTIONS (CORS)
// --------------------------------------------------
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-API-Key'
    }
  })
}