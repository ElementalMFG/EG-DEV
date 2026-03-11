/**
 * Instant Quote Redirect
 * Redirects /rentals/instant-quote to /quote
 */

import { redirect } from 'next/navigation'

export default function InstantQuoteRedirectPage() {
  redirect('/quote')
}
