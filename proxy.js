import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const RESTRICTED_ROUTES = {
  LOGISTIK: ["/user", "/report"],
};

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const token =
    request.cookies.get("next-auth.session-token") ||
    request.cookies.get("__Secure-next-auth.session-token");

  if (!token && pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (token && pathname === "/") {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  if (token) {
    const decoded = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (decoded?.role) {
      const role = decoded.role.toUpperCase();
      const restricted = RESTRICTED_ROUTES[role] || [];

      const isRestricted = restricted.some(
        (route) => pathname === route || pathname.startsWith(route + "/")
      );

      if (isRestricted) {
        return NextResponse.rewrite(new URL("/unauthorized", request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
