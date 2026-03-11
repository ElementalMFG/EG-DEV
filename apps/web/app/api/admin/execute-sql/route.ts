/**
 * Admin API to execute SQL directly
 * TEMPORARY - For fixing the RLS policy issue
 */

import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { sql } = await request.json()

    if (!sql) {
      return NextResponse.json(
        { error: 'SQL query required' },
        { status: 400 }
      )
    }

    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

    // Execute via psql using environment variables
    const { exec } = require('child_process')
    const util = require('util')
    const execPromise = util.promisify(exec)

    // Build connection string from Supabase URL
    // Format: postgres://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
    const projectRef = 'camfzsdrrslkvsgcmyxm'

    return NextResponse.json({
      error: 'Direct SQL execution not available via API',
      message: 'Please use Supabase dashboard SQL editor',
      dashboardUrl: `https://supabase.com/dashboard/project/${projectRef}/sql/new`,
      sqlToRun: sql
    })

  } catch (error) {
    console.error('Execute SQL error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    )
  }
}
