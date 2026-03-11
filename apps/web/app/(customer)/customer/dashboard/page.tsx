/**
 * Dashboard Redirect
 * Redirects /customer/dashboard to /customer
 */

import { redirect } from 'next/navigation'

export default function DashboardRedirectPage() {
  redirect('/customer')
}
