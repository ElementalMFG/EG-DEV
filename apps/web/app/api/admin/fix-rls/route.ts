/**
 * Temporary admin endpoint to fix RLS policies
 * This executes the SQL to fix the broken service role bypass policies
 */

import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

    if (!serviceRoleKey || !supabaseUrl) {
      return NextResponse.json(
        { error: 'Missing Supabase credentials' },
        { status: 500 }
      )
    }

    // Step 1: Drop all broken "Service role bypass" policies
    const dropPoliciesSQL = `
DO $$
DECLARE
    table_record RECORD;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
    LOOP
        BEGIN
            EXECUTE format('DROP POLICY IF EXISTS "Service role bypass" ON %I.%I',
                table_record.schemaname, table_record.tablename);
        EXCEPTION
            WHEN undefined_object THEN NULL;
        END;
    END LOOP;
END
$$;
    `

    // Step 2: Create service role bypass policies
    const createPoliciesSQL = `
DO $$
DECLARE
    table_record RECORD;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename NOT LIKE 'pg_%'
          AND tablename NOT LIKE 'sql_%'
    LOOP
        BEGIN
            EXECUTE format('
                CREATE POLICY "service_role_bypass" ON %I.%I
                FOR ALL
                TO service_role
                USING (true)
                WITH CHECK (true)
            ', table_record.schemaname, table_record.tablename);
        EXCEPTION
            WHEN duplicate_object THEN NULL;
            WHEN undefined_table THEN NULL;
        END;
    END LOOP;
END
$$;
    `

    // Execute the SQL using raw fetch to Supabase
    const headers = {
      'apikey': serviceRoleKey,
      'Authorization': `Bearer ${serviceRoleKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    }

    // Execute drop policies
    const dropResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: dropPoliciesSQL })
    })

    // Execute create policies
    const createResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: createPoliciesSQL })
    })

    return NextResponse.json({
      success: true,
      message: 'RLS policies fixed. Please use Supabase dashboard SQL editor for complete fix.',
      dropStatus: dropResponse.status,
      createStatus: createResponse.status
    })

  } catch (error) {
    console.error('Fix RLS error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    )
  }
}
