'use client'

import { useEffect, useState } from 'react'
import { testConnection } from '@/lib/supabase/queries'
import { useAuth } from '@/hooks/useSupabase'

export function SupabaseTest() {
  const [connectionStatus, setConnectionStatus] = useState<string>('Testing...')
  const { user, loading, isAuthenticated } = useAuth()

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const result = await testConnection()
        if (result.success) {
          setConnectionStatus('✅ Supabase connection successful')
        } else {
          const errorMsg = result.error && typeof result.error === 'object' && 'message' in result.error
            ? (result.error as Error).message
            : 'Unknown error'
          setConnectionStatus(`❌ Connection failed: ${errorMsg}`)
        }
      } catch (err) {
        setConnectionStatus(`❌ Connection error: ${err}`)
      }
    }

    checkConnection()
  }, [])

  if (loading) {
    return (
      <div className="p-4 bg-card rounded-lg border">
        <h3 className="text-lg font-semibold mb-2">Supabase Status</h3>
        <p>Loading authentication state...</p>
      </div>
    )
  }

  return (
    <div className="p-4 bg-card rounded-lg border space-y-3">
      <h3 className="text-lg font-semibold">Supabase Integration Status</h3>

      <div className="space-y-2">
        <p className="text-sm">
          <strong>Connection:</strong> {connectionStatus}
        </p>

        <p className="text-sm">
          <strong>Authentication:</strong> {isAuthenticated ? '✅ User authenticated' : '⚠️ No user session'}
        </p>

        {user && (
          <p className="text-sm">
            <strong>User ID:</strong> {user.id}
          </p>
        )}

        <p className="text-sm">
          <strong>Environment:</strong> {process.env.NODE_ENV}
        </p>

        <p className="text-sm">
          <strong>Supabase URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Configured' : '❌ Missing'}
        </p>
      </div>
    </div>
  )
}