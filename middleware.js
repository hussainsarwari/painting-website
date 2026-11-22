import { NextResponse } from "next/server";
import { getCookieName, verifySessionToken } from "@/lib/auth/session";

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(getCookieName())?.value;
  const session = await verifySessionToken(token);
  const isLoginPage = pathname === "/admin/login";
  const isPublicAdminApi = pathname === "/api/admin/login" || pathname === "/api/admin/logout";

  if (isPublicAdminApi) {
    return NextResponse.next();
  }

  if (isLoginPage) {
    if (session) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
