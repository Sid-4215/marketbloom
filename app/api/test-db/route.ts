import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function GET() {
  try {
    const result = await pool.query('SELECT NOW() as time, version() as version');
    
    return NextResponse.json({ 
      success: true,
      database: 'connected',
      time: result.rows[0].time,
      version: result.rows[0].version
    });
  } catch (error: any) {
    return NextResponse.json({ 
      success: false,
      database: 'disconnected',
      error: error.message
    }, { status: 500 });
  }
}