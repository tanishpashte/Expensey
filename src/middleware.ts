import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;

  const isAuthPage = nextUrl.pathname.startsWith("/auth");
  const isLandingPage = nextUrl.pathname === "/";
  const isFeaturesPage = nextUrl.pathname.startsWith("/features");

  if (isLoggedIn && (isAuthPage || isLandingPage)) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  if (!isLoggedIn && !isAuthPage && !isLandingPage && !isFeaturesPage) {
    return NextResponse.redirect(new URL("/auth", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  // Pattern to skip internal Next.js paths and static files
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};