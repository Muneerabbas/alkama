import { NextResponse, type NextRequest } from "next/server";
import { verifySession, SESSION_COOKIE } from "@/lib/auth/jwt";

const LOGIN_PATH = "/admin/login";

/**
 * Protects the admin area. Runs on the Edge runtime, so JWT verification uses
 * `jose`. Unauthenticated users hitting /admin/* are redirected to the login
 * page; authenticated users hitting the login page are sent to the dashboard.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  // API routes: respond with JSON 401 rather than redirecting to an HTML page.
  if (pathname.startsWith("/api/")) {
    if (!session) {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    return NextResponse.next();
  }

  const isLogin = pathname === LOGIN_PATH;

  if (isLogin) {
    if (session) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  }

  // All other /admin/* routes require a valid session.
  if (!session) {
    const url = new URL(LOGIN_PATH, req.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Protect admin pages and admin API routes.
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
