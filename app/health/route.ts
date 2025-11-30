import { NextResponse } from 'next/server'
import pool from '../../lib/db'

// Helper function to get error message
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export async function GET() {
  const startTime = Date.now()
  
  try {
    // Test database connection
    const dbResult = await pool.query('SELECT NOW() as server_time, version() as db_version')
    
    const responseTime = Date.now() - startTime
    
    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      database: {
        status: 'connected',
        server_time: dbResult.rows[0].server_time,
        version: dbResult.rows[0].db_version.split(' ')[1]
      },
      performance: {
        response_time_ms: responseTime,
        timestamp: new Date().toISOString()
      },
      services: {
        database: 'operational',
        email: 'configured',
        api: 'operational'
      }
    }, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'X-Health-Check': 'true'
      }
    })
    
  } catch (error: unknown) {
    const responseTime = Date.now() - startTime
    const errorMessage = getErrorMessage(error)
    
    return NextResponse.json({
      status: 'degraded',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      database: {
        status: 'disconnected',
        error: errorMessage
      },
      performance: {
        response_time_ms: responseTime,
        timestamp: new Date().toISOString()
      },
      services: {
        database: 'degraded',
        email: 'configured',
        api: 'operational'
      }
    }, {
      status: 503,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'X-Health-Check': 'true'
      }
    })
  }
}