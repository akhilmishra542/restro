import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const roleRoutes: Record<string, string[]> = {
  "/dashboard":  ["admin", "manager", "waiter", "kitchen"],
  "/tables":     ["admin", "manager", "waiter"],
  "/orders":     ["admin", "manager", "waiter", "kitchen"],
  "/billing":    ["admin", "manager"],
  "/inventory":  ["admin", "manager"],
  "/reports":    ["admin", "manager"],
  "/menu":       ["admin", "manager"],
};

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  // Not logged in → redirect to login
  if (!session) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const role = session.user?.role;

  // Check role-based access
  for (const [route, allowedRoles] of Object.entries(roleRoutes)) {
    if (pathname.startsWith(route) && !allowedRoles.includes(role)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/tables/:path*",
    "/orders/:path*",
    "/billing/:path*",
    "/inventory/:path*",
    "/reports/:path*",
    "/menu/:path*",
  ],
};
