import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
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

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protected routes - redirect to login if not authenticated
  const protectedPaths = ["/admin", "/entrenador", "/recepcion", "/mi-cuenta"]
  const isProtectedRoute = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  )

  if (isProtectedRoute && !user) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  // If user is logged in, check role-based access
  if (user && isProtectedRoute) {
    // We'll get the role from user metadata for middleware-level checks
    const role = user.user_metadata?.role || "cliente"

    const roleRoutes: Record<string, string[]> = {
      admin: ["/admin", "/entrenador", "/recepcion", "/mi-cuenta"],
      entrenador: ["/entrenador", "/mi-cuenta"],
      recepcionista: ["/recepcion", "/mi-cuenta"],
      cliente: ["/mi-cuenta"],
    }

    const allowedPaths = roleRoutes[role] || ["/mi-cuenta"]
    const hasAccess = allowedPaths.some((path) =>
      request.nextUrl.pathname.startsWith(path)
    )

    if (!hasAccess) {
      const url = request.nextUrl.clone()
      url.pathname = allowedPaths[0] || "/mi-cuenta"
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
