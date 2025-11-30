import { NextRequest, NextResponse } from 'next/server'
import pool from '../../../../lib/db'
import { verifyAdminToken } from '../../../../lib/jwt'

const requireAdminAuth = (request: NextRequest) => {
  const header = request.headers.get('authorization')
  if (!header || !header.startsWith("Bearer ")) {
    console.warn('❌ Admin auth failed: No authorization header')
    return false
  }

  const token = header.substring(7)
  return verifyAdminToken(token)
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Await the params for Next.js 16
  const { id } = await params;
  
  if (!requireAdminAuth(request)) {
    return NextResponse.json({ success: false, message: "Admin authentication required" }, { status: 401 })
  }

  try {
    const result = await pool.query("DELETE FROM submissions WHERE id=$1", [id])

    if (result.rowCount === 0) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Deleted" })
  } catch (err) {
    console.error("❌ Delete Error:", err)
    return NextResponse.json({ success: false, message: "Database error" }, { status: 500 })
  }
}