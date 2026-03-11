import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // Public routes (allow all) - including auth pages
  const PUBLIC_ROUTES = ['/', '/about', '/services', '/equipment-services', '/contact', '/equipment', '/test', '/login', '/signup', '/reset-password']
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname) || pathname.startsWith('/blog') || pathname.startsWith('/api')

  if (isPublicRoute) {
    return supabaseResponse
  }

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(url)
    }

    // Verify user is actually an admin
    const { data: adminData } = await supabase
      .from('admin_users')
      .select('id')
      .eq('email', user.email || '')
      .eq('is_active', true)
      .single()

    if (!adminData) {
      // Authenticated but not admin - redirect to customer portal
      const url = request.nextUrl.clone()
      url.pathname = '/customer'
      return NextResponse.redirect(url)
    }
  }

  // Protect customer routes
  if (pathname.startsWith('/customer')) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(url)
    }
    // Customers can access (admins can too)
  }

  // Protect legacy dashboard route (redirect to new customer route)
  if (pathname.startsWith('/dashboard') && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('returnUrl', '/customer')
    return NextResponse.redirect(url)
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is. If you're
  // creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the response to redirect to the login page by calling:
  //    const redirectResponse = NextResponse.redirect(new URL('/auth/login', request.url))
  //    redirectResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  //    return redirectResponse

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}