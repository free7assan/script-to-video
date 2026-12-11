import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const publicRoutes = new Set(["/", "/login", "/signup", "/pricing"]);
const authApiPrefix = "/api/auth";

/**
 * Routes that require a session. Anything not listed here and not public is left
 * to Next so it can return a real 404 instead of a login redirect.
 */
const protectedPrefixes = [
  "/dashboard",
  "/channels",
  "/scripts",
  "/ideas",
  "/blueprints",
  "/video",
  "/settings",
  "/pricing/pro",
];

function isProtected(pathname: string): boolean {
  return protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes, auth API, /admin (admin page handles auth itself), and the blog
  if (
    publicRoutes.has(pathname) ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/llms.txt" ||
    pathname === "/ai.txt" ||
    pathname === "/ai-catalog.json" ||
    pathname.startsWith("/.well-known/") ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith(authApiPrefix) ||
    pathname.startsWith("/auth/callback") ||
    pathname.startsWith("/api/blog") ||
    pathname.startsWith("/api/payments/webhook") ||
    pathname.startsWith("/api/demo/") ||
    pathname.startsWith("/api/cron/") ||
    pathname.startsWith("/admin")
  ) {
    return NextResponse.next();
  }

  // Unknown pages fall through to Next's 404 instead of redirecting to /login.
  if (!pathname.startsWith("/api/") && !isProtected(pathname)) {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    // API requests get a clean 401 JSON response (not an HTML redirect).
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // Admin users are restricted to admin pages only
  const { data: admin } = await supabase
    .from("admins")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (admin && !pathname.startsWith("/admin") && !pathname.startsWith("/api/")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|\\.well-known/|robots\\.txt|sitemap\\.xml|llms\\.txt|ai-catalog\\.json|manifest\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
