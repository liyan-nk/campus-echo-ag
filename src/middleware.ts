import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Define protected routes
const adminRoutes = ["/admin"];
const studentRoutes = ["/dashboard", "/post"];
const publicRoutes = ["/", "/login", "/register"];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;
  const isBanned = req.auth?.user?.isBanned;

  // 1. Prevent banned users from doing anything
  if (isLoggedIn && isBanned) {
    if (nextUrl.pathname !== "/banned") {
      return NextResponse.redirect(new URL("/banned", nextUrl));
    }
    return null;
  }

  // 2. Prevent unauthenticated access to protected routes
  const isStudentRoute = studentRoutes.some((route) => nextUrl.pathname.startsWith(route));
  if (isStudentRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  // 3. Admin RBAC protection
  const isAdminRoute = adminRoutes.some((route) => nextUrl.pathname.startsWith(route));
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", nextUrl));
    }
    if (role !== "ADMIN" && role !== "MODERATOR") {
      return NextResponse.redirect(new URL("/dashboard", nextUrl));
    }
  }

  // 4. Redirect logged-in users away from auth pages
  if (isLoggedIn && (nextUrl.pathname === "/login" || nextUrl.pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  return null;
});

// Matcher to define which routes run through middleware
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
