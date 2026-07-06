import { NextResponse, type NextRequest } from "next/server";
import { parseSession, PROTECTED_ROUTES } from "@/lib/auth";

const LOGIN_URL = "/auth/login";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect specific route prefixes
  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname === route || pathname.startsWith(route + "/")
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const session = parseSession(request.cookies.toString());
  const isLoggedIn = session !== null;

  if (!isLoggedIn) {
    const loginUrl = new URL(LOGIN_URL, request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based access: admin routes need admin role
  if (pathname.startsWith("/admin") && session.role !== "admin") {
    const loginUrl = new URL(LOGIN_URL, request.url);
    loginUrl.searchParams.set(
      "error",
      "You need admin privileges to access that page"
    );
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all protected route prefixes
    "/admin/:path*",
    "/staff/:path*",
    "/customer/:path*",
    "/onboarding/:path*",
  ],
};
