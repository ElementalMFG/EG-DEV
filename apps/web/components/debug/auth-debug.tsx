'use client'

import { useAuth } from '@/lib/auth/auth-provider'

export function AuthDebug() {
  const { user, customer, loading } = useAuth()

  // Only show in development
  if (process.env.NODE_ENV === 'production') return null

  return (
    <div style={{
      position: 'fixed',
      bottom: 10,
      right: 10,
      background: '#1a1a1a',
      color: '#0ff',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      border: '1px solid #0ff',
      fontFamily: 'monospace',
      minWidth: '200px'
    }}>
      <div><strong>Auth Debug:</strong></div>
      <div>Loading: {loading ? 'YES' : 'NO'}</div>
      <div>User: {user ? user.email : 'NULL'}</div>
      <div>Customer: {customer ? customer.first_name : 'NULL'}</div>
    </div>
  )
}
