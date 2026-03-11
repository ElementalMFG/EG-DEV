/**
 * New Rental Redirect
 * Redirects /rentals/new to /quote
 */

import { redirect } from 'next/navigation'

export default function NewRentalRedirectPage() {
  redirect('/quote')
}
