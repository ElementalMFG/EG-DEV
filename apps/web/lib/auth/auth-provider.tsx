'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface Customer {
  id: string
  email: string
  first_name: string
  last_name: string
  company?: string
  customer_tier: string
  loyalty_points: number
  account_status: string
}

interface AuthContextType {
  user: User | null
  customer: Customer | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  customer: null,
  loading: true,
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('[AuthProvider] Initial session:', session ? 'exists' : 'none')
      setUser(session?.user ?? null)

      if (session?.user) {
        loadCustomerData(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log('[AuthProvider] Auth changed:', _event, session ? 'has session' : 'no session')
      setUser(session?.user ?? null)

      if (session?.user) {
        loadCustomerData(session.user.id)
      } else {
        setCustomer(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  async function loadCustomerData(userId: string) {
    try {
      console.log('[AuthProvider] Loading customer:', userId)
      const { data, error } = await supabase
        .from('customers')
        .select('id, email, first_name, last_name, company, customer_tier, loyalty_points, account_status')
        .eq('id', userId)
        .single()

      if (error) throw error

      console.log('[AuthProvider] Customer loaded:', data.first_name)
      setCustomer(data as Customer)
    } catch (error) {
      console.error('[AuthProvider] Error loading customer:', error)
      setCustomer(null)
    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    setUser(null)
    setCustomer(null)
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, customer, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
