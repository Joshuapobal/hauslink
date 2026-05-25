// src/proxy.ts
// HausLink — Route Protection Proxy (Next.js 16)
// Uses getToken directly — withAuth is not compatible with Next.js 16 proxy.ts

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/properties",
  "/about",
  "/contact",
  "/pricing",
  "/terms",
  "/privacy",
  "/help",
  "/unauthorized",
  "/site-status",
  "/api/auth",
  "/api/og",
];

function isPublicRoute(pathname: string) {
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/") || pathname === route
  );
}

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // ── Unauthenticated ──────────────────────────────────────
  if (!token) {
    if (isPublicRoute(pathname)) return NextResponse.next();
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = token.role as string;
  const accountStatus = token.accountStatus as string;

  const isOnboarding = pathname.startsWith("/onboarding");
  const isApi = pathname.startsWith("/api");
  const isPublic =
    pathname === "/" ||
    pathname.startsWith("/properties") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/terms") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/help");

  // ── Redirect pending_payment users to billing ────────────
  if (
    accountStatus === "pending_payment" &&
    !isOnboarding &&
    !isApi &&
    !isPublic
  ) {
    return NextResponse.redirect(
      new URL(`/onboarding/payment?role=${role}`, req.url)
    );
  }

  // ── Redirect pending_approval landlords ──────────────────
  if (
    accountStatus === "pending_approval" &&
    !isOnboarding &&
    !isApi &&
    !isPublic
  ) {
    return NextResponse.redirect(new URL("/onboarding/pending", req.url));
  }

  // ── Role-based access control ────────────────────────────
  if (role === "tenant" && pathname.startsWith("/landlord")) {
    return NextResponse.redirect(new URL("/tenant", req.url));
  }
  if (role === "tenant" && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }
  if (role === "landlord" && pathname.startsWith("/tenant")) {
    return NextResponse.redirect(new URL("/landlord", req.url));
  }
  if (role === "landlord" && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }
  if (role !== "admin" && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  // ── /dashboard → correct role dashboard ─────────────────
  if (pathname === "/dashboard") {
    if (role === "tenant") return NextResponse.redirect(new URL("/tenant", req.url));
    if (role === "landlord") return NextResponse.redirect(new URL("/landlord", req.url));
    if (role === "admin") return NextResponse.redirect(new URL("/admin", req.url));
  }

  // ── Redirect authenticated users away from auth pages ────
  if (pathname === "/login" || pathname === "/register") {
    if (role === "admin") return NextResponse.redirect(new URL("/admin", req.url));
    if (role === "landlord") return NextResponse.redirect(new URL("/landlord", req.url));
    return NextResponse.redirect(new URL("/tenant", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
